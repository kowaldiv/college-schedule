import { useState } from "react";
import { Typography } from "@/src/ui/components/atoms/Typography";
import { WeekDays } from "./components/WeekDays";
import { ScheduleList } from "./components/schedule-list/ScheduleList";
import { getTargetDate } from "@/src/utils/get-target-date";
import { ChooseGroup } from "./components/ChooseGroup";

export default function SchedulePage() {
  const [selectedDate, setSelectedDate] = useState(getTargetDate());
  const [selectedGroup, setSelectedGroup] = useState<{
    selectedGroupId: number;
    selectedGroupName: string;
  } | null>(null);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <ChooseGroup onSelectGroup={setSelectedGroup} />
      <WeekDays selectedDate={selectedDate} onSelectDate={setSelectedDate} />

      <div className="mt-6 space-y-3">
        {selectedGroup ? (
          <ScheduleList
            selectedDate={selectedDate}
            selectedGroup={selectedGroup}
          />
        ) : (
          <div className="text-center py-12">
            <Typography variant="body1" color="muted" align="center">
              Выберите группу которой хочешь получить расписание!
            </Typography>
          </div>
        )}
      </div>
    </div>
  );
}
