"use client";

/**
 * Minimal shadcn-style Tabs primitive. Controlled, no Radix.
 * - value: the active tab key
 * - onValueChange: fired with the new key
 * - <TabsList> renders the trigger row
 * - <TabsTrigger value="k"> is a single trigger
 * - <TabsContent value="k"> shows when value matches
 */
import * as React from "react";
import { cn } from "@/lib/utils";

interface TabsContextValue {
  value: string;
  onValueChange: (v: string) => void;
}
const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabs() {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error("Tabs.* must be used inside <Tabs>");
  return ctx;
}

export function Tabs({
  value,
  onValueChange,
  className,
  children,
}: {
  value: string;
  onValueChange: (v: string) => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <TabsContext.Provider value={{ value, onValueChange }}>
      <div className={cn("flex flex-col gap-4", className)}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex items-center gap-1 p-1 rounded-full border border-white/[0.06] bg-[var(--color-card)] w-fit",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function TabsTrigger({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { value: active, onValueChange } = useTabs();
  const isActive = active === value;
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      onClick={() => onValueChange(value)}
      className={cn(
        "px-3.5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
        isActive
          ? "bg-[var(--color-blue)]/15 text-[var(--color-blue)] border border-[var(--color-blue)]/35"
          : "text-white/45 hover:text-white/80 border border-transparent",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { value: active } = useTabs();
  if (active !== value) return null;
  return <div className={cn("animate-in fade-in duration-200", className)}>{children}</div>;
}
