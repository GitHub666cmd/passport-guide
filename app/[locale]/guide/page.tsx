import { getTranslations, setRequestLocale } from "next-intl/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DateEstimator } from "@/components/tools/date-estimator";
import { FeeCalculator } from "@/components/tools/fee-calculator";
import { MaterialChecklist } from "@/components/tools/material-checklist";
import { SectionNav } from "@/components/section-nav";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: `${t("title")} - ${locale === "en" ? "National Guide" : "全国通用攻略"}`,
    description: t("description"),
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  const prep = t.raw("sections.prep") as {
    generalItems: string[];
    noteItems: string[];
    photoText: string;
    table: { group: string; materials: string; remarks: string };
    tableRows: { group: string; materials: string; remarks: string }[];
  };

  const fee = t.raw("sections.fee") as {
    passportItems: string[];
    visaItems: string[];
    visaTypeItems: string[];
    recommendation: string;
  };

  const progress = t.raw("sections.progress") as {
    queryItems: string[];
    urgentText: string;
    pickupText: string;
  };

  const validity = t.raw("sections.validity") as {
    items: { title: string; text: string }[];
  };

  const faq = t.raw("sections.faq") as {
    items: { q: string; a: string }[];
  };

  const tips = t.raw("sections.tips") as {
    items: { title: string; text: string }[];
  };

  return (
    <main className="container mx-auto flex max-w-6xl flex-1 gap-8 px-4 py-8">
      <SectionNav />

      <div className="min-w-0 flex-1 space-y-12">
        {/* Prep Section */}
        <section id="prep">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t("sections.prep.title")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border-l-4 border-l-green-500 bg-green-50 p-4 dark:bg-green-950/20">
                  <p className="font-semibold">{t("sections.prep.general")}</p>
                  <ul className="mt-2 list-inside list-disc text-sm text-muted-foreground">
                    {prep.generalItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border-l-4 border-l-red-500 bg-red-50 p-4 dark:bg-red-950/20">
                  <p className="font-semibold">{t("sections.prep.notes")}</p>
                  <ul className="mt-2 list-inside list-disc text-sm text-muted-foreground">
                    {prep.noteItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <MaterialChecklist />

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="py-2 text-left font-semibold">{prep.table.group}</th>
                      <th className="py-2 text-left font-semibold">{prep.table.materials}</th>
                      <th className="py-2 text-left font-semibold">{prep.table.remarks}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prep.tableRows.map((row, i) => (
                      <tr key={i} className="border-b">
                        <td className="py-2">{row.group}</td>
                        <td className="py-2 text-muted-foreground">{row.materials}</td>
                        <td className="py-2 text-muted-foreground">{row.remarks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-lg bg-amber-50 p-4 text-sm dark:bg-amber-950/20">
                <p className="font-semibold text-amber-900 dark:text-amber-100">
                  {t("sections.prep.photo")}
                </p>
                <p className="mt-1 text-amber-800 dark:text-amber-200">{prep.photoText}</p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Book Section */}
        <section id="book">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t("sections.book.title")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <ol className="list-inside list-decimal space-y-2 text-muted-foreground">
                {(t.raw("sections.book.steps") as string[]).map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
              <p className="text-sm text-muted-foreground">{t("sections.book.tip")}</p>
              <DateEstimator />
            </CardContent>
          </Card>
        </section>

        {/* Flow Section */}
        <section id="flow">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t("sections.flow.title")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(t.raw("sections.flow.checklist") as string[]).map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-lg border p-4"
                  >
                    <Badge variant="outline" className="mt-0.5 shrink-0">
                      {i + 1}
                    </Badge>
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border-l-4 border-l-red-500 bg-red-50 p-4 text-sm dark:bg-red-950/20">
                {t("sections.flow.warning")}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Fee Section */}
        <section id="fee">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t("sections.fee.title")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <p className="mb-3 font-semibold">{t("sections.fee.passportFee")}</p>
                  <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                    {fee.passportItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-3 font-semibold">{t("sections.fee.visaFee")}</p>
                  <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                    {fee.visaItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <p className="mb-3 font-semibold">{t("sections.fee.visaTypes")}</p>
                <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                  {fee.visaTypeItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <FeeCalculator />
              <div className="rounded-lg border-l-4 border-l-amber-400 bg-amber-50 p-4 text-sm dark:bg-amber-950/20">
                {fee.recommendation}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Progress Section */}
        <section id="progress">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t("sections.progress.title")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <p className="mb-3 font-semibold">{t("sections.progress.query")}</p>
                  <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                    {progress.queryItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="mb-2 font-semibold">{t("sections.progress.urgent")}</p>
                    <p className="text-sm text-muted-foreground">{progress.urgentText}</p>
                  </div>
                  <div>
                    <p className="mb-2 font-semibold">{t("sections.progress.pickup")}</p>
                    <p className="text-sm text-muted-foreground">{progress.pickupText}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Validity Section */}
        <section id="validity">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t("sections.validity.title")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {validity.items.map((item, i) => (
                  <div key={i} className="rounded-lg border p-4">
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* FAQ Section */}
        <section id="faq">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t("sections.faq.title")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {faq.items.map((item, i) => (
                  <div key={i} className="space-y-1">
                    <p className="font-semibold">{item.q}</p>
                    <p className="text-sm text-muted-foreground">{item.a}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Tips Section */}
        <section id="tips">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t("sections.tips.title")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {tips.items.map((item, i) => (
                  <div key={i} className="rounded-lg border p-4">
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
