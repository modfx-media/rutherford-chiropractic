import { cache } from "react";
import { connection } from "next/server";
import { isProductionBuild } from "./cms/safe";
import {
  fallbackGoogleReviews,
  googleReviewsMeta,
  type GoogleReview,
  type GoogleReviewsMeta,
} from "./reviews";

const PLACE_ID =
  process.env.GOOGLE_PLACE_ID?.trim() || googleReviewsMeta.placeId;

const FIELD_MASK =
  "id,displayName,rating,userRatingCount,googleMapsUri,reviews";

/** Places is given 5 seconds. A hung request must fail, not stall the render. */
const PLACES_TIMEOUT_MS = 5000;

type PlacesReview = {
  rating?: number;
  text?: { text?: string };
  authorAttribution?: { displayName?: string };
  relativePublishTimeDescription?: string;
};

type PlaceDetails = {
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesReview[];
};

function isThisClinic(displayName: string | undefined): boolean {
  const name = (displayName ?? "").toLowerCase();
  return name.includes("rutherford") && name.includes("spine");
}

function emptyResult(
  extras: Partial<GoogleReviewsMeta> = {},
): { reviews: GoogleReview[]; meta: GoogleReviewsMeta } {
  return {
    reviews: fallbackGoogleReviews,
    meta: {
      placeId: PLACE_ID,
      rating: null,
      reviewCount: null,
      reviewsUrl: extras.reviewsUrl ?? "",
      ...extras,
    },
  };
}

/**
 * Live Places read. Throws on a missing key, timeout, network error, non-OK
 * response or a response without the listing name, so only a successful
 * response is stored in the fetch cache (3 days).
 */
async function fetchPlaceDetails(): Promise<PlaceDetails> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  if (!apiKey) throw new Error("GOOGLE_PLACES_API_KEY is not set");
  if (!PLACE_ID) throw new Error("GOOGLE_PLACE_ID is not set");

  const res = await fetch(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(PLACE_ID)}`,
    {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": FIELD_MASK,
      },
      signal: AbortSignal.timeout(PLACES_TIMEOUT_MS),
      next: { revalidate: 259200, tags: ["google-reviews"] },
    },
  );

  if (!res.ok) throw new Error(`Google Places responded ${res.status}`);
  const place = (await res.json()) as PlaceDetails;
  if (!place || typeof place !== "object" || typeof place.displayName?.text !== "string") {
    throw new Error("Google Places response is missing the listing name");
  }
  return place;
}

function toDisplayedReviews(reviews: PlacesReview[] | undefined): GoogleReview[] {
  if (!reviews?.length) return [];
  return reviews.flatMap((review) => {
    const quote = review.text?.text?.trim() ?? "";
    const name = review.authorAttribution?.displayName?.trim() ?? "";
    if (review.rating !== 5 || !quote || !name) return [];
    return [
      {
        name,
        quote,
        relativeTime: review.relativePublishTimeDescription?.trim() ?? "",
        rating: 5 as const,
      },
    ];
  });
}

export const getDisplayedGoogleReviews = cache(async (): Promise<{
  reviews: GoogleReview[];
  meta: GoogleReviewsMeta;
}> => {
  let place: PlaceDetails;
  try {
    place = await fetchPlaceDetails();
  } catch (error) {
    // Never cache the fallback reviews or counts. At runtime the fallback render
    // is dynamic (connection), so ISR regeneration fails and the last good page
    // with live reviews keeps being served. The build returns the fallback so a
    // build without Places still succeeds.
    console.error("[reviews]", error);
    if (!isProductionBuild()) await connection();
    return emptyResult();
  }

  if (!isThisClinic(place.displayName?.text)) {
    return emptyResult();
  }

  const live = toDisplayedReviews(place.reviews);
  const reviews = live.length > 0 ? live : fallbackGoogleReviews;

  return {
    reviews,
    meta: {
      placeId: PLACE_ID,
      rating: typeof place.rating === "number" ? place.rating : null,
      reviewCount:
        typeof place.userRatingCount === "number"
          ? place.userRatingCount
          : null,
      reviewsUrl: place.googleMapsUri ?? "",
    },
  };
});
