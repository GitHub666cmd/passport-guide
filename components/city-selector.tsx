"use client";

import { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { divisions, provinces } from "@/data/divisions";

const ALL_DISTRICTS = "all";

export function CitySelector() {
  const t = useTranslations();
  const router = useRouter();
  const params = useParams();
  const locale = (params.locale as string) || "zh-CN";

  const [provinceName, setProvinceName] = useState<string>("");
  const [cityName, setCityName] = useState<string>("");
  const [districtName, setDistrictName] = useState<string>(ALL_DISTRICTS);

  const cities = useMemo(
    () => (provinceName ? Object.keys(divisions[provinceName]) : []),
    [provinceName]
  );

  const districts = useMemo(
    () => (provinceName && cityName ? divisions[provinceName][cityName] : []),
    [provinceName, cityName]
  );

  function handleProvinceChange(value: string) {
    setProvinceName(value);
    setCityName("");
    setDistrictName(ALL_DISTRICTS);
  }

  function handleCityChange(value: string) {
    setCityName(value);
    setDistrictName(ALL_DISTRICTS);
  }

  function handleViewGuide() {
    if (!provinceName || !cityName) return;

    const provinceSlug = encodeURIComponent(provinceName);
    const citySlug = encodeURIComponent(cityName);
    const baseUrl = `/${locale}/city/${provinceSlug}/${citySlug}`;

    router.push(baseUrl);
  }

  const canSubmit = provinceName && cityName;

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">{t("citySelector.description")}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">{t("citySelector.province")}</label>
          <Select value={provinceName} onValueChange={handleProvinceChange}>
            <SelectTrigger>
              <SelectValue placeholder={t("citySelector.placeholder")} />
            </SelectTrigger>
            <SelectContent>
              {provinces.map((province) => (
                <SelectItem key={province} value={province}>
                  {province}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">{t("citySelector.city")}</label>
          <Select value={cityName} onValueChange={handleCityChange} disabled={!provinceName}>
            <SelectTrigger>
              <SelectValue placeholder={t("citySelector.placeholder")} />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">{t("citySelector.district")}</label>
          <Select
            value={districtName}
            onValueChange={setDistrictName}
            disabled={!cityName || districts.length === 0}
          >
            <SelectTrigger>
              <SelectValue placeholder={t("citySelector.placeholder")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_DISTRICTS}>
                {districts.length > 0 ? "全部区县" : "全市通用"}
              </SelectItem>
              {districts.map((district) => (
                <SelectItem key={district} value={district}>
                  {district}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button onClick={handleViewGuide} disabled={!canSubmit} className="rounded-full">
          <MapPin className="mr-2 h-4 w-4" />
          {t("citySelector.viewGuide")}
        </Button>
        <Button
          variant="outline"
          onClick={() => router.push(`/${locale}/guide`)}
          className="rounded-full"
        >
          <Search className="mr-2 h-4 w-4" />
          {t("citySelector.nationalGuide")}
        </Button>
      </div>
    </div>
  );
}
