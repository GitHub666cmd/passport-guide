import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MaterialChecklist } from "@/components/tools/material-checklist";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const materials = [
  {
    group: "16周岁以上普通居民",
    materials: "身份证",
    remarks: "临时身份证同样有效",
  },
  {
    group: "未满16周岁未成年人",
    materials: "户口簿或身份证 + 监护人身份证 + 出生医学证明",
    remarks: "监护人必须陪同，离婚需抚养权证明",
  },
  {
    group: "国家工作人员/公职人员",
    materials: "基础材料 + 单位同意办理出入境证件的函",
    remarks: "需加盖人事/单位公章",
  },
  {
    group: "换发/补发",
    materials: "旧证件（换发）或损毁说明",
    remarks: "遗失无需登报",
  },
];

export function PrepSection() {
  return (
    <section id="prep" className="scroll-mt-24 space-y-6">
      <h2 className="text-2xl font-bold border-l-4 border-amber-400 pl-4">
        1. 材料准备 · 对号入座
      </h2>

      <div className="grid gap-6 lg:grid-cols-2">
        <MaterialChecklist />

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">通用材料</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>身份证原件（临时身份证可用）</li>
                <li>符合标准的证件照（大厅免费拍摄）</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-red-200 bg-red-50 dark:bg-red-950/20">
            <CardHeader>
              <CardTitle className="text-lg text-red-900 dark:text-red-100">核心须知</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-red-800 dark:text-red-200">
                <li>全国任意出入境窗口均可办理，无需居住证</li>
                <li>必须本人到场（采集指纹+签名）</li>
                <li>未成年人须监护人陪同</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">材料对照表</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>人群</TableHead>
                <TableHead>必须材料原件</TableHead>
                <TableHead>特殊备注</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {materials.map((row) => (
                <TableRow key={row.group}>
                  <TableCell className="font-medium">{row.group}</TableCell>
                  <TableCell>{row.materials}</TableCell>
                  <TableCell>{row.remarks}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200">
        <CardContent className="pt-6">
          <p className="text-amber-900 dark:text-amber-100">
            <strong>照片硬要求：</strong>深色有领衣服，露眉露耳，不戴美瞳/首饰，笑不露齿，可化淡妆。大厅免费自助拍照立等可取。
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
