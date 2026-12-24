"use client";
import { Dialog as Primitive } from "@base-ui/react/dialog";
import type { ReactNode } from "react";

export const Dialog = Primitive.Root;
export const DialogTitle = Primitive.Title;
export const DialogClose = Primitive.Close;
export function DialogContent({ children }: { children: ReactNode }) {
  return (
    <Primitive.Portal>
      <Primitive.Backdrop className="fixed inset-0 z-[100] bg-black/55 transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none" />
      <Primitive.Popup className="fixed left-1/2 top-1/2 z-[101] max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-foreground/15 bg-card p-5 text-foreground shadow-2xl outline-none transition-[opacity,scale] duration-200 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none">
        {children}
      </Primitive.Popup>
    </Primitive.Portal>
  );
}
