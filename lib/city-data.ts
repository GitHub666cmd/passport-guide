import { getCityData } from "@/data/cities";
import type { CityData, Office } from "@/types";

export function loadCityData(province: string, city: string): CityData | null {
  return getCityData(province, city);
}

export function getOfficesForDistrict(
  cityData: CityData,
  districtName?: string | null
): Office[] {
  if (!districtName || districtName === "all") {
    return Object.values(cityData.districts).flatMap((district) => district.offices);
  }
  return cityData.districts[districtName]?.offices || [];
}

export function getDistricts(cityData: CityData): string[] {
  return Object.keys(cityData.districts);
}
