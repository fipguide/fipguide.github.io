import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const bookings = defineCollection({
  loader: glob({
    pattern: "**/*.mdx",
    base: "../content/astro-showcase/booking",
    generateId: ({ entry }) => entry.replace(/\.mdx$/, "").replace("/", "-"),
    deferRender: true,
  }),
  schema: z
    .object({
      title: z.string(),
    })
    .passthrough(),
});

export const collections = { bookings };
