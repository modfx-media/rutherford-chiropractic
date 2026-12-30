import type { GlobalConfig } from "payload";
import { revalidateCmsGlobal } from "../lib/cms/revalidate";

const navItemFields = [
  { name: "label", type: "text" as const },
  { name: "href", type: "text" as const },
];

const globalRevalidation = {
  afterChange: [
    ({ doc, context }: { doc: unknown; context: Record<string, unknown> }) => {
      revalidateCmsGlobal(context);
      return doc;
    },
  ],
};

export const Header: GlobalConfig = {
  slug: "header",
  hooks: globalRevalidation,
  fields: [
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "nav",
      type: "array",
      fields: [
        ...navItemFields,
        {
          name: "children",
          type: "array",
          fields: navItemFields,
        },
      ],
    },
  ],
};

export const Footer: GlobalConfig = {
  slug: "footer",
  hooks: globalRevalidation,
  fields: [
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "tagline",
      type: "textarea",
    },
    {
      name: "nav",
      type: "array",
      fields: navItemFields,
    },
  ],
};

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  hooks: globalRevalidation,
  fields: [
    { name: "siteName", type: "text" },
    { name: "tagline", type: "textarea" },
    { name: "phone", type: "text" },
    { name: "email", type: "email" },
    { name: "address", type: "textarea" },
    { name: "origin", type: "text" },
  ],
};
