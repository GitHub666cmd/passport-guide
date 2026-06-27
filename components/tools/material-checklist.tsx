"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ClipboardCheck, User, Users, Briefcase, RefreshCw, FileX } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";

type ApplicantType = "adult" | "minor" | "official" | "renew" | "replace" | "lost";

const ICONS: Record<ApplicantType, React.ReactNode> = {
  adult: <User className="h-5 w-5" />,
  minor: <Users className="h-5 w-5" />,
  official: <Briefcase className="h-5 w-5" />,
  renew: <RefreshCw className="h-5 w-5" />,
  replace: <FileX className="h-5 w-5" />,
  lost: <FileX className="h-5 w-5" />,
};

export function MaterialChecklist() {
  const t = useTranslations("materialChecklist");
  const [type, setType] = useState<ApplicantType>("adult");
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const options = t.raw("options") as Record<ApplicantType, string>;
  const materials = t.raw("materials") as Record<ApplicantType, string[]>;

  const currentItems = materials[type] || [];
  const total = currentItems.length;
  const completed = currentItems.filter((item) => checked[item]).length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  function toggle(item: string) {
    setChecked((prev) => ({ ...prev, [item]: !prev[item] }));
  }

  function handleTypeChange(value: ApplicantType) {
    setType(value);
    setChecked({});
  }

  return (
    <Card className="border-l-4 border-l-green-500">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <ClipboardCheck className="h-5 w-5" />
          {t("title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={type} onValueChange={(v) => handleTypeChange(v as ApplicantType)}>
          <SelectTrigger>
            <SelectValue placeholder={t("placeholder")} />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(options) as ApplicantType[]).map((key) => (
              <SelectItem key={key} value={key}>
                {options[key]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>{t("progress")}</span>
            <span>
              {completed}/{total}
            </span>
          </div>
          <Progress value={progress} />
        </div>

        <div className="space-y-2">
          {currentItems.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
            >
              <Checkbox
                id={item}
                checked={!!checked[item]}
                onCheckedChange={() => toggle(item)}
                className="mt-0.5"
              />
              <Label
                htmlFor={item}
                className={`cursor-pointer font-normal ${checked[item] ? "text-muted-foreground line-through" : ""}`}
              >
                {item}
              </Label>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
