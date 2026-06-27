"use client";

import { useTranslations } from "next-intl";
import { ArrowLeft, MapPin, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { OfficeList } from "@/components/office-list";
import { CitySelector } from "@/components/city-selector";
import { FeedbackDialog } from "@/components/feedback-dialog";
import type { CityData, Office } from "@/types";

interface CityPageContentProps {
  locale: string;
  province: string;
  city: string;
  district: string | null;
  cityData: CityData | null;
  offices: Office[];
}

export function CityPageContent({
  locale,
  province,
  city,
  district,
  cityData,
  offices,
}: CityPageContentProps) {
  const t = useTranslations();

  return (
    <main className="flex-1 container mx-auto max-w-5xl px-4 py-8">
      <a
        href={`/${locale}`}
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("common.back")}
      </a>

      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="mb-2 text-3xl font-extrabold md:text-4xl">
            {city} · {t("sections.offices.title")}
          </h1>
          <p className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            {province} {city} {district ? `· ${district}` : ""}
          </p>
        </div>
        <FeedbackDialog context={`${province} ${city} ${district || ""}`} />
      </div>

      <div className="grid gap-8">
        {!cityData && (
          <Card className="border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/20">
            <CardContent className="flex items-start gap-3 pt-6">
              <AlertCircle className="mt-0.5 h-5 w-5 text-amber-600" />
              <div>
                <p className="font-medium text-amber-900 dark:text-amber-100">
                  {t("citySelector.noDataTitle")}
                </p>
                <p className="mt-1 text-sm text-amber-700 dark:text-amber-200">
                  {t("citySelector.noDataDescription")}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {cityData?.localNotes && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t("citySelector.localPolicy")}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{cityData.localNotes}</p>
            </CardContent>
          </Card>
        )}

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl">
                {district || t("sections.offices.title")}
              </CardTitle>
              <div className="flex items-center gap-2">
                {cityData && (
                  <Badge variant="outline">
                    {offices.length} 个网点
                  </Badge>
                )}
                <FeedbackDialog context={`${province} ${city} ${district || ""}`} />
              </div>
            </CardHeader>
            <CardContent>
              <OfficeList offices={offices} />
            </CardContent>
          </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{t("citySelector.title")}</CardTitle>
          </CardHeader>
          <CardContent>
            <CitySelector />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
