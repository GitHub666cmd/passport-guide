import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="border-t bg-muted/30 mt-auto">
      <div className="container mx-auto max-w-5xl px-4 py-8 text-center text-sm text-muted-foreground">
        <p className="mb-2">{t("footer.disclaimer")}</p>
        <p>{t("footer.warning")}</p>
      </div>
    </footer>
  );
}
