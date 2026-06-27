"use client";

import { useParams } from "next/navigation";
import { usePathname, useRouter } from "@/lib/navigation";
import { routing } from "@/i18n/routing";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const labels: Record<string, string> = {
  "zh-CN": "🇨🇳 简体中文",
  "zh-TW": "🇭🇰 繁體中文",
  en: "🇺🇸 English",
};

export function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const locale = (params.locale as string) ?? routing.defaultLocale;

  function handleChange(value: string) {
    router.replace(pathname, { locale: value });
  }

  return (
    <Select value={locale} onValueChange={handleChange}>
      <SelectTrigger className="w-[150px] rounded-full">
        <SelectValue placeholder="Language" />
      </SelectTrigger>
      <SelectContent>
        {routing.locales.map((loc) => (
          <SelectItem key={loc} value={loc}>
            {labels[loc]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
