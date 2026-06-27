import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "护照和港澳通行证能一起办吗？",
    answer:
      "可以！预约同时勾选，现场一次性办理，省时省力。",
  },
  {
    question: "异地无居住证能办吗？",
    answer:
      "能，全国通办，仅凭身份证即可。",
  },
  {
    question: "通行证办好了可以直接去澳门吗？",
    answer:
      "不行，必须有有效签注（L 或 G 签），且签注在有效期内。",
  },
  {
    question: "未成年人如何办理？",
    answer:
      "监护人陪同，带户口簿 + 出生证明 + 监护人身份证。",
  },
  {
    question: "港澳签注可以只办香港不办澳门吗？",
    answer:
      "可以，按需选择目的地和次数。",
  },
  {
    question: "办理进度显示“审批中”正常吗？",
    answer:
      "正常，制证周期需 7-20 天。",
  },
  {
    question: "照片可以自己带吗？",
    answer:
      "可以带符合《出入境证件相片指引》的光盘或回执，更推荐大厅免费拍。",
  },
  {
    question: "哪里可以办 24 小时自助签注？",
    answer:
      "多数城市政务服务中心出入境大厅旁设有自助签注机，可办理港澳再次签注（立等可取）。",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="scroll-mt-24 space-y-6">
      <h2 className="text-2xl font-bold border-l-4 border-amber-400 pl-4">
        7. 高频问题 · 疑难解答
      </h2>

      <Card>
        <CardContent className="pt-6">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </section>
  );
}
