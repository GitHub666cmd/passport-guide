"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const flowSteps = [
  "线上预约完成（带身份证原件）",
  "到达出入境大厅，出示预约码签到",
  "自助照相区免费拍照（获取回执）",
  "填表机打印申请表 + 取排队号",
  "窗口提交材料、采集指纹、电子签名",
  "缴费（护照 120 / 港澳证 60 + 签注费）",
  "领取《受理回执》，核对预估取证日期",
  "等待制证，通过小程序查询进度",
  "取证（邮寄或现场自取）",
];

const timelineSteps = [
  "预约签到",
  "免费拍照",
  "自助填表",
  "窗口受理",
  "缴费",
  "领回执单",
  "等待制证",
  "取证/邮寄",
];

export function FlowSection() {
  const [checked, setChecked] = useState<Set<number>>(new Set());

  function toggle(index: number) {
    const next = new Set(checked);
    if (next.has(index)) {
      next.delete(index);
    } else {
      next.add(index);
    }
    setChecked(next);
  }

  return (
    <section id="flow" className="scroll-mt-24 space-y-6">
      <h2 className="text-2xl font-bold border-l-4 border-amber-400 pl-4">
        3. 现场办理全景流程图
      </h2>

      <div className="flex flex-wrap gap-3">
        {timelineSteps.map((step, index) => (
          <div
            key={index}
            className="flex-1 min-w-[100px] bg-amber-50 dark:bg-amber-950/20 rounded-2xl p-4 text-center border-b-4 border-amber-400"
          >
            <div className="w-8 h-8 rounded-full bg-teal-700 text-white flex items-center justify-center font-bold mx-auto mb-2">
              {index + 1}
            </div>
            <p className="text-sm font-medium">{step}</p>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">可勾选跟踪清单</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {flowSteps.map((step, index) => (
              <div
                key={index}
                className={`flex items-start gap-3 rounded-full border px-4 py-3 transition-colors cursor-pointer ${
                  checked.has(index)
                    ? "bg-teal-50 dark:bg-teal-950/20 line-through text-muted-foreground"
                    : "bg-background hover:bg-muted/50"
                }`}
                onClick={() => toggle(index)}
              >
                <Checkbox
                  checked={checked.has(index)}
                  onCheckedChange={() => toggle(index)}
                  className="mt-0.5"
                />
                <Label className="cursor-pointer">
                  {index + 1}. {step}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-red-200 bg-red-50 dark:bg-red-950/20">
        <CardContent className="pt-6">
          <p className="text-red-900 dark:text-red-100">
            ❗ 港澳通行证切记：拿到证件后必须检查背面是否有<strong>有效签注</strong>！否则无法过关。
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
