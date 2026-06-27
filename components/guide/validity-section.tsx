import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ValiditySection() {
  return (
    <section id="validity" className="scroll-mt-24 space-y-6">
      <h2 className="text-2xl font-bold border-l-4 border-amber-400 pl-4">
        6. 证件有效期 & 换发提醒
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">普通护照</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              16 周岁以上有效期 10 年，16 周岁以下 5 年。建议有效期不足 6 个月换发。
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">港澳通行证</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              16 周岁以上 10 年，以下 5 年。有效期不足 3 个月 20 天无法申请签注，请提前换证。
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">换发场景</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              签注页用尽、证件损毁、姓名/容貌变更、有效期不足均需换发。
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
