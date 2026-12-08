"use client";

import { Popover, PopoverContent, PopoverTrigger, Portal } from "@chakra-ui/react";
import { useReducedMotion } from "framer-motion";
import { useEffect, useId, useState, type ReactElement, type ReactNode } from "react";

export function PreviewShell({ trigger, children, className, width = 300 }: {
  trigger: ReactElement;
  children: ReactNode;
  className: string;
  width?: number;
}) {
  const reducedMotion = useReducedMotion();
  const id = useId();
  const [isOpen, setOpen] = useState(false);
  useEffect(() => {
    if (!isOpen) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [isOpen]);
  return (
    <Popover id={id} isOpen={isOpen} onOpen={() => setOpen(true)} onClose={() => setOpen(false)} trigger="hover" placement="top" gutter={12} openDelay={180} closeDelay={180} isLazy autoFocus={false} returnFocusOnClose={false} preventOverflow>
      <PopoverTrigger>{trigger}</PopoverTrigger>
      <Portal>
        <PopoverContent
          className={className}
          width={`min(${width}px, calc(100vw - 32px))`}
          bg="transparent" border="0" boxShadow="none" _focus={{ boxShadow: "none" }}
          motionProps={{ variants: {
            enter: { opacity: 1, y: 0, scale: 1, transition: { duration: reducedMotion ? 0 : 0.18, ease: [0.23, 1, 0.32, 1] } },
            exit: { opacity: 0, y: reducedMotion ? 0 : 5, scale: reducedMotion ? 1 : 0.97, transition: { duration: reducedMotion ? 0 : 0.12 } },
          } }}
        >{children}</PopoverContent>
      </Portal>
    </Popover>
  );
}
