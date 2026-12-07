import type { ComponentProps } from "react";

import { Button as UiButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Button({ className, ...props }: ComponentProps<typeof UiButton>) {
  return <UiButton className={cn("gap-2 [&_svg]:size-4", className)} {...props} />;
}
