import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Rocket, Package } from "lucide-react";

export function ProgressSection() {
  return (
    <section id="progress" className="scroll-mt-24 space-y-6">
      <h2 className="text-2xl font-bold border-l-4 border-amber-400 pl-4">
        5. 进度查询 · 加急通道 · 取证方式
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Search className="h-5 w-5 text-teal-600" />
              查询方法
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>“移民局12367”小程序 → 办证进度查询</li>
              <li>官网 s.nia.gov.cn</li>
              <li>12367 热线电话</li>
              <li>持回执单到受理大厅</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Rocket className="h-5 w-5 text-teal-600" />
              免费加急办理
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              适用情形：奔丧、重症探望、留学开学临近、签证即将到期。带好证明材料窗口申请，不加收费用，3-5 个工作日。
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Package className="h-5 w-5 text-teal-600" />
              取证方式
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>现场自取（本人身份证 + 回执单）</li>
              <li>邮寄到家（办理时填写地址，邮费到付）</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
