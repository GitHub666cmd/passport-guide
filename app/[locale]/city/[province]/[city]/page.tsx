import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { divisions } from "@/data/divisions";
import { routing } from "@/i18n/routing";
import { loadCityData, getOfficesForDistrict } from "@/lib/city-data";
import { CityPageContent } from "@/components/city-page-content";

interface CityPageProps {
  params: Promise<{ locale: string; province: string; city: string }>;
}

export function generateStaticParams() {
  const params: { locale: string; province: string; city: string }[] = [];

  for (const locale of routing.locales) {
    for (const [province, cities] of Object.entries(divisions)) {
      for (const city of Object.keys(cities)) {
        params.push({
          locale,
          province: encodeURIComponent(province),
          city: encodeURIComponent(city),
        });
      }
    }
  }

  return params;
}

export async function generateMetadata({ params }: CityPageProps) {
  const { locale, city } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: `${decodeURIComponent(city)} · ${t("title")}`,
    description: t("description"),
  };
}

export default async function CityPage({ params }: CityPageProps) {
  const { locale, province: provinceParam, city: cityParam } = await params;
  setRequestLocale(locale);

  const provinceName = decodeURIComponent(provinceParam);
  const cityName = decodeURIComponent(cityParam);

  const province = divisions[provinceName];
  if (!province || !province[cityName]) {
    notFound();
  }

  const cityData = loadCityData(provinceName, cityName);
  const offices = cityData ? getOfficesForDistrict(cityData, null) : [];

  return (
    <CityPageContent
      locale={locale}
      province={provinceName}
      city={cityName}
      district={null}
      cityData={cityData}
      offices={offices}
    />
  );
}
