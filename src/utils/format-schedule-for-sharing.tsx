import type { Lesson } from "../api/schedule.api";
import { formatTime } from "./fromat-time";

export function formatScheduleForSharing({
  schedule,
  date,
  group,
}: {
  schedule: Lesson[] | null;
  date: string;
  group: string;
}) {
  let result = ` 🎉 Расписание на ${date}\n`;
  result += ` 📚 Для группы ${group}\n`;
  result += `────────────────\n`;

  if (schedule && schedule.length > 0) {
    for (const lesson of schedule) {
      const formattedStartTime = formatTime(lesson.start_time);
      const formattedEndTime = formatTime(lesson.end_time);

      result += `\n ${getNumberEmoji(lesson.num)} ${lesson.name}\n`;
      result += ` 🧑‍🏫 ${lesson.teacher_name}\n`;
      result += ` 🚪 ${lesson.cab_num}\n`;
      result += ` ⌛️ ${formattedStartTime}-${formattedEndTime}\n`;
    }
  } else {
    result += `❌ Пока нету расписания!`;
  }

  return result;
}

function getNumberEmoji(num: number): string {
  const emojis: Record<number, string> = {
    1: "1️⃣",
    2: "2️⃣",
    3: "3️⃣",
    4: "4️⃣",
    5: "5️⃣",
    6: "6️⃣",
    7: "7️⃣",
    8: "8️⃣",
  };
  return emojis[num] || `${num}️⃣`;
}
