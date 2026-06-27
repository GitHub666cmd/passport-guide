"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MessageSquare, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface FeedbackDialogProps {
  context?: string;
}

export function FeedbackDialog({ context = "" }: FeedbackDialogProps) {
  const t = useTranslations("common");
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    if (!content.trim()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/feedback/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          context,
          content,
          url: typeof window !== "undefined" ? window.location.href : "",
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success("感谢您的反馈，我们会尽快核实更新！");
        setContent("");
        setOpen(false);
      } else {
        toast.error(result.error || "提交失败，请稍后重试");
      }
    } catch {
      toast.error("提交失败，请检查网络连接");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          <MessageSquare className="mr-1.5 h-3.5 w-3.5" />
          {t("feedback")}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("feedback")}</DialogTitle>
          <DialogDescription>
            如果您发现网点地址、电话、工作时间等信息有误，请告诉我们。
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 py-4">
          <Label htmlFor="feedback-content">反馈内容</Label>
          <Textarea
            id="feedback-content"
            placeholder="请描述具体错误，例如：地址已变更、电话打不通、工作时间调整等..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={submitting}>
            {t("cancel")}
          </Button>
          <Button onClick={handleSubmit} disabled={!content.trim() || submitting}>
            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t("submit")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
