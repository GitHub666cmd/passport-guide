"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const sectionIds = [
  "prep",
  "book",
  "flow",
  "fee",
  "progress",
  "validity",
  "faq",
  "offices",
  "tips",
];

export function SectionNav() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-20 z-40 hidden xl:block w-64 shrink-0 self-start">
      <div className="rounded-xl border bg-card p-4 shadow-sm">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {tCommon("toc")}
        </p>
        <ul className="space-y-1">
          {sectionIds.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={cn(
                  "block rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-accent",
                  activeId === id && "bg-accent font-medium text-accent-foreground"
                )}
              >
                {t(id)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
