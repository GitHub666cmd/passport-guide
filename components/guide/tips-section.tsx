import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Printer, FileCheck, PrinterIcon } from "lucide-react";

const tips = [
  {
    icon: Clock,
    title: "最佳办理时间",
    content: "避开寒暑假及节前高峰，周二至周四上午人较少。",
  },
  {
    icon: Printer,
    title: "电子签注提示",
    content: "已持有港澳通行证且卡片在有效期内，可在自助签注机申请团队旅游签注（立等可取）。",
  },
  {
    icon: FileCheck,
    title: "加急材料清单",
    content: "学校录取通知书/医院证明/亲属死亡证明等，需复印件。",
  },
  {
    icon: PrinterIcon,
    title: "打印攻略",
    content: "本页面支持打印（Ctrl+P），已优化打印样式，可制成纸质版。",
  },
];

export function TipsSection() {
  return (
    <section id="tips" className="scroll-mt-24 space-y-6">
      <h2 className="text-2xl font-bold border-l-4 border-amber-400 pl-4">
        9. 大神级经验汇总
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {tips.map((tip, index) => (
          <Card key={index} className="bg-gradient-to-br from-teal-50 to-white dark:from-teal-950/20 dark:to-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <tip.icon className="h-5 w-5 text-teal-600" />
                {tip.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{tip.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
