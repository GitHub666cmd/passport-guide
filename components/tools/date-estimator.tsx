"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CalendarDays } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { addWorkingDays, addCalendarDays } from "@/lib/date-utils";

type HouseholdType = "local" | "provincial" | "crossProvince" | "urgent";

export function DateEstimator() {
  const t = useTranslations("sections.book.calculator");
  const tCity = useTranslations("citySelector");
  const [date, setDate] = useState("");
  const [type, setType] = useState<HouseholdType>("local");
  const [result, setResult] = useState<{
    local: string;
    cross: string;
    urgent?: string;
  } | null>(null);

  function calculate() {
    if (!date) return;

    const start = new Date(date);
    const localDate = addWorkingDays(start, 7);
    const crossDate = addCalendarDays(start, 20);
    const urgentDate = addWorkingDays(start, 4);

    setResult({
      local: localDate.toLocaleDateString(),
      cross: crossDate.toLocaleDateString(),
      urgent: urgentDate.toLocaleDateString(),
    });
  }

  const estimate =
    type === "urgent"
      ? result?.urgent
      : type === "crossProvince"
        ? result?.cross
        : result?.local;

  const options = t.raw("householdOptions") as Record<string, string>;

  return (
    <Card className="border-l-4 border-l-primary">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <CalendarDays className="h-5 w-5" />
          {t("title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>{t("label")}</Label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>{t("householdLabel")}</Label>
            <Select value={type} onValueChange={(v) => setType(v as HouseholdType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="local">{options.local}</SelectItem>
                <SelectItem value="crossProvince">{options.crossProvince}</SelectItem>
                <SelectItem value="urgent">{options.urgent}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button onClick={calculate} disabled={!date}>
          {t("button")}
        </Button>

        {result && (
          <div className="rounded-lg bg-muted p-4">
            <p className="font-medium">
              {t("estimateLabel")}：{estimate}
            </p>
            <div className="mt-2 space-y-1 text-sm text-muted-foreground">
              <p>{t("local")}：{result.local}</p>
              <p>{t("cross")}：{result.cross}</p>
              <p>{t("urgent")}：{result.urgent}</p>
            </div>
          </div>
        )}

        <p className="text-xs text-muted-foreground">{t("disclaimer")}</p>
      </CardContent>
    </Card>
  );
}
