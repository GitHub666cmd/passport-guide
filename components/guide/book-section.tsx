import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DateEstimator } from "@/components/tools/date-estimator";

const steps = [
  "微信/支付宝搜索“移民局12367” → 官方小程序",
  "点击“我的”实名认证（人脸识别）",
  "首页 → 中国公民服务 → 现场办证预约",
  "选择办理地区及时间",
  "勾选证件：普通护照 + 往来港澳通行证（可同时办理）",
  "确认提交，截图保存预约码",
];

export function BookSection() {
  return (
    <section id="book" className="scroll-mt-24 space-y-6">
      <h2 className="text-2xl font-bold border-l-4 border-amber-400 pl-4">
        2. 线上预约（移民局 12367）
      </h2>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">预约流程</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
              {steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted-foreground bg-muted p-3 rounded-lg">
              💡 预约后爽约三次将影响信用，请按时前往。
            </p>
          </CardContent>
        </Card>

        <DateEstimator />
      </div>
    </section>
  );
}
