import { useState } from "react";
import { Button } from "../atoms/Button";

export function CopyButton({
  labels,
  variant,
  className,
  text,
}: {
  labels?: {
    initial: React.ReactNode;
    success: React.ReactNode;
  };
  variant?: "primary" | "default";
  className?: string;
  text: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // сбросить через 2 секунды
    } catch (err) {
      console.error("Не удалось скопировать:", err);
    }
  };

  return (
    <Button
      variant={variant}
      className={`${className} border border-border`}
      onClick={handleCopy}
    >
      {labels
        ? copied
          ? labels.success
          : labels.initial
        : copied
          ? "✅ Скопировано"
          : "📋 Копировать"}
    </Button>
  );
}
