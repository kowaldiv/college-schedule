import type { Lesson } from "@/src/api/schedule.api";
import { Typography } from "@/src/ui/components/atoms/Typography";

export function ScheduleItem({
  subjectName,
  teacherName,
  classroom,
  startTime,
  endTime,
}: Lesson) {
  const timeRange = `${startTime} - ${endTime}`;

  return (
    <div className="border-b border-border last:border-b-0">
      <div className="px-4 py-3">
        {/* Время пары */}
        <div className="flex items-baseline gap-3 mb-2">
          <Typography variant="body2" color="muted">
            {timeRange}
          </Typography>
        </div>

        {/* Предмет */}
        <Typography variant="body1" className="font-medium mb-1">
          {subjectName}
        </Typography>

        {/* Преподаватель */}
        <div className="flex items-center gap-2">
          <Typography variant="body2" color="muted">
            {teacherName}
          </Typography>
        </div>

        {/* Аудитория */}
        <div className="mt-1">
          <Typography variant="caption" color="secondary">
            {classroom}
          </Typography>
        </div>
      </div>
    </div>
  );
}