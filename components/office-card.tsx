"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Phone, MapPin, Clock, Info, Check, Copy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Office } from "@/types";

interface OfficeCardProps {
  office: Office;
}

export function OfficeCard({ office }: OfficeCardProps) {
  const t = useTranslations("common");
  const tOffice = useTranslations("sections.offices");
  const [copied, setCopied] = useState(false);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(office.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  function handleCall() {
    window.location.href = `tel:${office.phone.replace(/\s/g, "")}`;
  }

  function handleNavigate() {
    const query = encodeURIComponent(office.address);
    window.open(`https://map.baidu.com/search/${query}`, "_blank");
  }

  return (
    <Card className="h-full transition-shadow hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg">{office.name}</CardTitle>
          {office.selfService && (
            <Badge variant="secondary" className="shrink-0">
              {tOffice("selfService")}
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
            className="h-7 w-7 shrink-0"
            onClick={copyAddress}
            title={t("copy")}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-green-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </Button>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <Phone className="h-4 w-4 shrink-0 text-muted-foreground" />
          <a
            href={`tel:${office.phone.replace(/\s/g, "")}`}
            className="flex-1 text-primary hover:underline"
          >
            {office.phone}
          </a>
        </div>

        <div className="space-y-1 text-sm">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span>{office.hours.weekday}</span>
          </div>
          {office.hours.saturday && (
            <div className="pl-6 text-muted-foreground">
              周六 {office.hours.saturday}
            </div>
          )}
        </div>

        {office.notes && (
          <div className="flex items-start gap-2 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{office.notes}</span>
          </div>
        )}

        <div className="flex gap-2 pt-1">
          <Button variant="outline" size="sm" className="flex-1" onClick={handleCall}>
            <Phone className="mr-1.5 h-3.5 w-3.5" />
            {t("call")}
          </Button>
          <Button variant="outline" size="sm" className="flex-1" onClick={handleNavigate}>
            <MapPin className="mr-1.5 h-3.5 w-3.5" />
            {t("navigate")}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
