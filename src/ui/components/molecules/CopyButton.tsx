import { useState } from "react";
import { Button } from "../atoms/Button";

export function CopyButton({ text }: { text: string }) {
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
    <Button onClick={handleCopy}>
      {copied ? "✅ Скопировано" : "📋 Копировать"}
    </Button>
  );
}
