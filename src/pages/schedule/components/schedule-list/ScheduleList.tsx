import { useEffect, useMemo, useState } from "react";
import { ScheduleItem } from "./ScheduleItem";
import { scheduleApi, type Lesson } from "@/src/api/schedule.api";
import { ErrorBadge } from "@/src/ui/components/molecules/ErrorBadge";
import { Loader } from "@/src/ui/components/atoms/Loader";
import { Typography } from "@/src/ui/components/atoms/Typography";
import { CopyButton } from "@/src/ui/components/molecules/CopyButton";
import { formatScheduleForSharing } from "@/src/utils/format-schedule-for-sharing";

function getScheduleByGroup(
  allSchedule: Lesson[],
  selectedGroupId: number,
): Lesson[] {
  return allSchedule.filter(
    (schedule) => schedule.group_id === selectedGroupId,
  );
}

export function ScheduleList({
  selectedDate,
  selectedGroup,
}: {
  selectedDate: string;
  selectedGroup: { selectedGroupId: number; selectedGroupName: string };
}) {
  const [allSchedule, setAllSchedule] = useState<Lesson[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { selectedGroupId, selectedGroupName } = selectedGroup;

  const schedule = useMemo(() => {
    if (!allSchedule) return null;
    return getScheduleByGroup(allSchedule, selectedGroupId);
  }, [allSchedule, selectedGroupId]);

  useEffect(() => {
    async function handleGetSchedule() {
      setIsLoading(true);
      const result = await scheduleApi.getSchedule({ date: selectedDate });
      setIsLoading(false);
      if (!result.success) {
        setErrorMessage(result.userMessage);
        return;
      } else {
        setAllSchedule(result.data);
      }
    }
    handleGetSchedule();
  }, [selectedDate]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Typography variant="h6">{selectedDate}</Typography>
        <CopyButton
          variant="default"
          text={formatScheduleForSharing({
            schedule: schedule,
            group: selectedGroupName,
            date: selectedDate,
          })}
          labels={{
            initial: "Скопировать расписание!",
            success: "Расписание скопированно!",
          }}
        />
      </div>
      {isLoading ? (
        <Loader />
      ) : (
        schedule &&
        (schedule.length !== 0 ? (
          schedule.map((item, index) => <ScheduleItem key={index} {...item} />)
        ) : (
          <Typography variant="body1" color="muted" align="center">
            Расписания пока нету!
          </Typography>
        ))
      )}
      <ErrorBadge errorMessage={errorMessage} />
    </div>
  );
}
