import type { Lesson } from "../api/schedule.api";

export function formatScheduleForSharing({
  schedule,
  date,
  group,
}: {
  schedule: Lesson[] | null;
  date: string;
  group: string;
}) {
  return `
      🎉 Расписание на ${date}
      📚 Для группы ${group}
      ──────────────────────
      ${
        schedule
          ? schedule.map((lesson) => {
              return `
          ${getNumberEmoji(lesson.num)} ${lesson.name}
          🧑‍🏫 ${lesson.teacher_name}
          🚪 ${lesson.cab_num}
          ⌛️ ${lesson.start_time}-${lesson.end_time}

          `;
            })
          : "Пока нету расписания!"
      }
    `;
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
