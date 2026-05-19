import type { Lesson } from "@/src/api/schedule.api";
import { Typography } from "@/src/ui/components/atoms/Typography";

export function ScheduleItem({
  name,
  teacher_name,
  cab_num,
  start_time,
  end_time,
  num,
}: Lesson) {
  // Форматируем время из ISO формата (2026-01-20T08:15:00Z → 08:15)
  const formatTime = (isoTime: string) => {
    const date = new Date(isoTime);
    return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  };

  const timeRange = `${formatTime(start_time)} - ${formatTime(end_time)}`;

  return (
    <div className="border-b border-border last:border-b-0">
      <div className="px-4 py-3">
        {/* Номер пары и время */}
        <div className="flex items-baseline gap-3 mb-2">
          <Typography variant="h5" className="font-bold">
            {num}
          </Typography>
          <Typography variant="body2" color="muted">
            {timeRange}
          </Typography>
        </div>

        {/* Предмет */}
        <Typography variant="body1" className="font-medium mb-1">
          {name}
        </Typography>

        {/* Преподаватель */}
        <div className="flex items-center gap-2">
          <Typography variant="body2" color="muted">
            {teacher_name}
          </Typography>
        </div>

        {/* Аудитория */}
        <div className="mt-1">
          <Typography variant="caption" color="secondary">
            {cab_num}
          </Typography>
        </div>
      </div>
    </div>
  );
}