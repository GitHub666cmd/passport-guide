import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { provinces, divisions } from "@/data/divisions";
import { loadCityData, getOfficesForDistrict } from "@/lib/city-data";
import { CityPageContent } from "@/components/city-page-content";

interface DistrictPageProps {
  params: Promise<{ locale: string; province: string; city: string; district: string }>;
}

export function generateStaticParams() {
  const params: { province: string; city: string; district: string }[] = [];

  for (const province of provinces) {
    const cities = Object.keys(divisions[province]);
    for (const city of cities) {
      const districts = divisions[province][city];
      for (const district of districts) {
        params.push({
          province: encodeURIComponent(province),
          city: encodeURIComponent(city),
          district: encodeURIComponent(district),
        });
      }
    }
  }

  return params;
}

export async function generateMetadata({ params }: DistrictPageProps) {
  const { locale, city, district } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: `${decodeURIComponent(district)} · ${decodeURIComponent(city)} · ${t("title")}`,
    description: t("description"),
  };
}

export default async function DistrictPage({ params }: DistrictPageProps) {
  const { locale, province: provinceParam, city: cityParam, district: districtParam } =
    await params;
  setRequestLocale(locale);

  const provinceName = decodeURIComponent(provinceParam);
  const cityName = decodeURIComponent(cityParam);
  const districtName = decodeURIComponent(districtParam);

  if (!provinces.includes(provinceName)) {
    notFound();
  }

  const cities = divisions[provinceName];
  if (!cities || !Object.keys(cities).includes(cityName)) {
    notFound();
  }

  const availableDistricts = cities[cityName];
  if (!availableDistricts.includes(districtName)) {
    notFound();
  }

  const cityData = loadCityData(provinceName, cityName);
  const offices = cityData
    ? getOfficesForDistrict(cityData, districtName)
    : [];

  return (
    <CityPageContent
      locale={locale}
      province={provinceName}
      city={cityName}
      district={districtName}
      cityData={cityData}
      offices={offices}
    />
  );
}
