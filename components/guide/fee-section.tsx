import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FeeCalculator } from "@/components/tools/fee-calculator";

export function FeeSection() {
  return (
    <section id="fee" className="scroll-mt-24 space-y-6">
      <h2 className="text-2xl font-bold border-l-4 border-amber-400 pl-4">
        4. 费用明细 & 港澳签注完全指南
      </h2>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">证件工本费</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>普通护照：120元/本</li>
                <li>往来港澳通行证：60元/证</li>
                <li>护照加注：免费</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">港澳签注费用</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>一次有效签注：15元</li>
                <li>二次有效：30元</li>
                <li>一年多次：80元</li>
                <li>三年多次：240元</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <FeeCalculator />

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">签注类型详解</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-muted-foreground">
              <p>
                <strong>团队旅游 L 签</strong>：全国通办，实际上可自助通关自由行，一次 15 元，最推荐。
              </p>
              <p>
                <strong>个人旅游 G 签</strong>：仅限开放城市户籍，非开放城市建议直接办 L 签。
              </p>
              <p>
                <strong>T 探亲 / S 商务 / D 逗留 / R 人才</strong>：需提供亲属关系或商务/就学证明。
              </p>
              <p>
                <strong>停留期</strong>：每次入境港澳最多停留 7 天（从入境次日计算），签注有效期 3 个月或 1 年。
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200">
        <CardContent className="pt-6">
          <p className="text-amber-900 dark:text-amber-100">
            💡 提醒：首次办理建议同时申办一次有效团队旅游签注（L）15元，无需跟团。
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
