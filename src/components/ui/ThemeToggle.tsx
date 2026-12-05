
"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="h-10 w-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-pressed={!isDark}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`
        group flex h-10 w-10 items-center justify-center
        rounded-full border backdrop-blur-xl
        transition-all duration-300 ease-out
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-offset-2

        ${
          isDark
            ? `
              border-[#00ff41]/20
              bg-white/[0.06]
              text-[#00ff41]
              shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]
              hover:border-[#00ff41]/60
              hover:bg-[#00ff41]/10
              hover:shadow-[0_0_18px_rgba(0,255,65,0.15)]
              focus-visible:ring-[#00ff41]
              focus-visible:ring-offset-[#030604]
            `
            : `
              border-[#B58A3A]/40
              bg-[#F3EBDD]/70
              text-[#087F78]
              shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_4px_14px_rgba(52,58,56,0.08)]
              hover:border-[#B58A3A]
              hover:bg-[#F3EBDD]
              hover:text-[#075F5A]
              hover:shadow-[0_0_18px_rgba(181,138,58,0.18)]
              focus-visible:ring-[#B58A3A]
              focus-visible:ring-offset-[#F3EBDD]
            `
        }
      `}
    >
      {isDark ? (
        <Sun className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <Moon className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12" />
      )}
    </button>
  );
}
