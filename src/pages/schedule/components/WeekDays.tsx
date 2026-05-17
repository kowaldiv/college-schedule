import { Button } from "@/src/ui/components/atoms/Button";
import { Typography } from "@/src/ui/components/atoms/Typography";
import { getDateRange } from "@/src/utils/get-date-range";

interface WeekDay {
  date: string;
  day: string;
  fullDate: string;
}

interface WeekDaysProps {
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

const days: WeekDay[] = getDateRange();

export function WeekDays({ selectedDate, onSelectDate }: WeekDaysProps) {
  return (
    <div className="flex justify-between gap-2 pb-2 sm:px-4">
      {days.map((day) => {
        const isSelected = selectedDate === day.fullDate;
        return (
          <Button
            key={day.fullDate}
            onClick={() => onSelectDate(day.fullDate)}
            className={`${isSelected ? "border border-border" : ""} flex flex-col items-center w-15`}
          >
            <Typography variant="body2">{day.date}</Typography>
            <Typography variant="caption">{day.day}</Typography>
          </Button>
        );
      })}
    </div>
  );
}
