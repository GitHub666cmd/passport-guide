"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { Calculator } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const FEES = {
  passport: 120,
  permit: 60,
  hkSingle: 15,
  hkDouble: 30,
  moSingle: 15,
  moDouble: 30,
};

export function FeeCalculator() {
  const t = useTranslations("feeCalculator");
  const [selections, setSelections] = useState<Record<string, boolean>>({
    passport: false,
    permit: false,
    hkSingle: false,
    hkDouble: false,
    moSingle: false,
    moDouble: false,
  });

  const total = useMemo(() => {
    return Object.entries(selections).reduce((sum, [key, checked]) => {
      return checked ? sum + (FEES[key as keyof typeof FEES] || 0) : sum;
    }, 0);
  }, [selections]);

  function toggle(key: string) {
    setSelections((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const labels = t.raw("labels") as Record<string, string>;

  return (
    <Card className="border-l-4 border-l-amber-400">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Calculator className="h-5 w-5" />
          {t("title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <p className="font-medium">{t("documentFees")}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <FeeItem
              id="passport"
              label={labels.passport}
              fee={FEES.passport}
              checked={selections.passport}
              onToggle={() => toggle("passport")}
            />
            <FeeItem
              id="permit"
              label={labels.permit}
              fee={FEES.permit}
              checked={selections.permit}
              onToggle={() => toggle("permit")}
            />
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-medium">{t("endorsementFees")}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <FeeItem
              id="hkSingle"
              label={labels.hkSingle}
              fee={FEES.hkSingle}
              checked={selections.hkSingle}
              onToggle={() => toggle("hkSingle")}
            />
            <FeeItem
              id="hkDouble"
              label={labels.hkDouble}
              fee={FEES.hkDouble}
              checked={selections.hkDouble}
              onToggle={() => toggle("hkDouble")}
            />
            <FeeItem
              id="moSingle"
              label={labels.moSingle}
              fee={FEES.moSingle}
              checked={selections.moSingle}
              onToggle={() => toggle("moSingle")}
            />
            <FeeItem
              id="moDouble"
              label={labels.moDouble}
              fee={FEES.moDouble}
              checked={selections.moDouble}
              onToggle={() => toggle("moDouble")}
            />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-muted p-4">
          <span className="font-medium">{t("total")}</span>
          <span className="text-2xl font-bold text-primary">¥{total}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function FeeItem({
  id,
  label,
  fee,
  checked,
  onToggle,
}: {
  id: string;
  label: string;
  fee: number;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-3">
      <div className="flex items-center gap-2">
        <Checkbox id={id} checked={checked} onCheckedChange={onToggle} />
        <Label htmlFor={id} className="cursor-pointer font-normal">
          {label}
        </Label>
      </div>
      <span className="font-medium">¥{fee}</span>
    </div>
  );
}
