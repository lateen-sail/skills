import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { SearchPage } from "@/pages/SearchPage";

const searchSchema = z.object({
  q: z.string().optional(),
});

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  component: SearchPage,
});
