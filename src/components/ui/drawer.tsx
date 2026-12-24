"use client";
import { Drawer as Primitive } from "@base-ui/react/drawer";
import type { ReactNode } from "react";

export const Drawer = Primitive.Root;
export const DrawerTitle = Primitive.Title;
export const DrawerClose = Primitive.Close;
export function DrawerContent({ children }: { children: ReactNode }) {
  return (
    <Primitive.Portal>
      <Primitive.Backdrop className="fixed inset-0 z-[100] bg-black/55 transition-opacity duration-300 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none" />
      <Primitive.Viewport className="fixed inset-0 z-[101] flex items-end justify-center">
        <Primitive.Popup className="flex max-h-[90dvh] w-full flex-col rounded-t-2xl border border-foreground/15 bg-card text-foreground shadow-2xl !outline-none focus:!outline-none focus-visible:!outline-none !ring-0 transition-[transform] duration-350 ease-out [transform:translateY(var(--drawer-swipe-movement-y,0px))] data-starting-style:[transform:translateY(100%)] data-ending-style:[transform:translateY(100%)] data-swiping:transition-none motion-reduce:transition-none">
          <div aria-hidden className="mx-auto my-3 h-1 w-10 shrink-0 rounded-full bg-muted-foreground/40" />
          <div className="min-h-0 overflow-y-auto px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{children}</div>
        </Primitive.Popup>
      </Primitive.Viewport>
    </Primitive.Portal>
  );
}
