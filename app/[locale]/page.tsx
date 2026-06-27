import { getTranslations, setRequestLocale } from "next-intl/server";
import { MapPin, FileText, Calculator, Calendar, Search } from "lucide-react";
import { CitySelector } from "@/components/city-selector";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const hotCities = [
  { province: "广西", city: "贵港" },
  { province: "广西", city: "南宁" },
  { province: "广东", city: "深圳" },
  { province: "广东", city: "广州" },
  { province: "北京", city: "北京" },
  { province: "上海", city: "上海" },
  { province: "四川", city: "成都" },
  { province: "浙江", city: "杭州" },
];

const quickLinks = [
  { icon: FileText, label: "材料清单", href: "guide#prep" },
  { icon: Calendar, label: "日期估算", href: "guide#book" },
  { icon: Calculator, label: "费用计算", href: "guide#fee" },
  { icon: Search, label: "进度查询", href: "guide#progress" },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 text-white py-16 md:py-24 px-4">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-teal-400 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <span className="inline-block rounded-full bg-amber-400 text-teal-950 px-4 py-1.5 text-sm font-bold mb-6">
            {t("hero.badge")}
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            {t("hero.title")} <br />
            <span className="text-amber-300">{t("hero.titleHighlight")}</span>
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-8">
            {t("hero.subtitle")}
          </p>
          <p className="text-sm opacity-70">
            {t("hero.lastUpdate", { date: "2026年6月" })}
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
        <Card className="border shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">{t("citySelector.title")}</CardTitle>
          </CardHeader>
          <CardContent>
            <CitySelector />
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5 text-teal-600" />
                {t("citySelector.hotCities")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {hotCities.map(({ province, city }) => (
                  <a
                    key={`${province}-${city}`}
                    href={`/${locale}/city/${encodeURIComponent(province)}/${encodeURIComponent(city)}/`}
                    className="inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {city}
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">快速工具</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {quickLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={href}
                    href={`/${locale}/${href}`}
                    className="inline-flex items-center gap-2 rounded-lg border p-3 text-sm font-medium transition-colors hover:bg-accent"
                  >
                    <Icon className="h-4 w-4 text-teal-600" />
                    {label}
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <a href={`/${locale}/guide`}>
            <Button size="lg" className="rounded-full px-8">
              <FileText className="mr-2 h-4 w-4" />
              {t("citySelector.nationalGuide")}
            </Button>
          </a>
        </div>
      </section>
    </main>
  );
}
