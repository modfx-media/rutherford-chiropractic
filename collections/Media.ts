import type { CollectionConfig } from "payload";
import { revalidateCmsCollection } from "@/lib/cms/revalidate";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc, context }) => {
        revalidateCmsCollection("media", [], context);
        return doc;
      },
    ],
    afterDelete: [
      ({ context }) => {
        revalidateCmsCollection("media", [], context);
      },
    ],
  },
  fields: [
    {
      name: "alt",
      type: "text",
    },
  ],
  upload: {
    // An explicit allow-list makes Payload read the whole uploaded file back after a client upload.
    // Without it, files over 1 MB hang while Payload probes the image header, so the image never attaches.
    mimeTypes: ["image/*", "application/pdf"],
  },
};
