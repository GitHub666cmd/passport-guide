export interface OfficeHours {
  weekday: string;
  saturday?: string;
  sunday?: string;
}

export interface Office {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: OfficeHours;
  selfService?: boolean;
  notes?: string;
}

export interface DistrictData {
  name: string;
  offices: Office[];
  notes?: string;
}

export interface CityData {
  province: string;
  city: string;
  cityEn: string;
  localNotes?: string;
  defaultDistrict: string;
  hotline?: string;
  website?: string;
  districts: Record<string, DistrictData>;
}

export type ApplicantType =
  | "adult"
  | "minor"
  | "official"
  | "renew"
  | "replace"
  | "lost";

export type HouseholdType = "local" | "provincial" | "crossProvince" | "urgent";
