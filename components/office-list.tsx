"use client";

import { useState } from "react";
import { Phone, MapPin, Clock, Printer, Copy, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import type { Office } from "@/types";

interface OfficeListProps {
  offices: Office[];
}

export function OfficeList({ offices }: OfficeListProps) {
  const t = useTranslations();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function copyText(text: string, id: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast.success(t("common.copied"));
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error(t("common.error"));
    }
  }

  if (offices.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
        {t("officeList.noData")}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {offices.map((office) => (
        <Card key={office.id} className="overflow-hidden">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="text-lg">{office.name}</CardTitle>
              {office.selfService && (
                <Badge variant="secondary" className="shrink-0">
                  <Printer className="mr-1 h-3 w-3" />
                  {t("sections.offices.selfService")}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="flex-1">{office.address}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 shrink-0"
                onClick={() => copyText(office.address, `${office.id}-addr`)}
              >
                {copiedId === `${office.id}-addr` ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span>{office.hours.weekday}</span>
            </div>

            {office.hours.saturday && (
              <div className="flex items-center gap-2 text-sm">
                <span className="w-4 text-xs text-muted-foreground">{t("officeList.saturday")}</span>
                <span>{office.hours.saturday}</span>
              </div>
            )}

            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 shrink-0 text-muted-foreground" />
              <a href={`tel:${office.phone}`} className="hover:underline">
                {office.phone}
              </a>
            </div>

            {office.notes && (
              <p className="text-xs text-muted-foreground bg-muted p-2 rounded">
                {office.notes}
              </p>
            )}

            <div className="flex gap-2 pt-1">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 rounded-full"
                onClick={() => copyText(office.address, `${office.id}-nav`)}
                asChild
              >
                <a
                  href={`https://uri.amap.com/search?keyword=${encodeURIComponent(office.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="mr-1 h-3 w-3" />
                  {t("common.navigate")}
                </a>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 rounded-full"
                asChild
              >
                <a href={`tel:${office.phone}`}>
                  <Phone className="mr-1 h-3 w-3" />
                  {t("common.call")}
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
