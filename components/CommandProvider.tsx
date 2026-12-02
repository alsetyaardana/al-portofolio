"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { PostMeta } from "@/lib/blog";
import { CommandHubPalette } from "./CommandHubPalette";

type CommandContextValue = {
  openCommand: () => void;
};

const CommandContext = createContext<CommandContextValue | null>(null);

export function CommandProvider({
  posts,
  children,
}: {
  posts: PostMeta[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <CommandContext.Provider value={{ openCommand: () => setOpen(true) }}>
      {children}
      <CommandHubPalette open={open} onClose={() => setOpen(false)} posts={posts} />
    </CommandContext.Provider>
  );
}

export function useCommand() {
  return useContext(CommandContext);
}
