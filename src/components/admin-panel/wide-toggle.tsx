"use client";

import { useEffect, useState } from "react";
import { GalleryHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider
} from "@/components/ui/tooltip";

export function WideToggle() {
  const [wideMode, setWideMode] = useState(false);

  useEffect(() => {
    if (wideMode) {
      document.body.classList.add("wide-mode");
    } else {
      document.body.classList.remove("wide-mode");
    }
  }, [wideMode]);

  return (
    <TooltipProvider disableHoverableContent>
      <Tooltip delayDuration={100}>
        <TooltipTrigger asChild>
          <Button
            className="rounded-full w-8 h-8 bg-background mr-2"
            variant="outline"
            size="icon"
            onClick={() => setWideMode((w) => !w)}
          >
            <GalleryHorizontal
              className={`w-[1.2rem] h-[1.2rem] transition-transform duration-300 ${wideMode ? "text-primary" : ""}`}
            />
            <span className="sr-only">Toggle Wide Mode</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          {wideMode ? "Full Width" : "1400px Max"}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}