import { useEffect, useMemo, useState } from "react";
import { ScheduleItem } from "./ScheduleItem";
import { scheduleApi, type Lesson } from "@/src/api/schedule.api";
import { ErrorBadge } from "@/src/ui/components/atoms/ErrorBadge";
import { Loader } from "@/src/ui/components/atoms/Loader";

function getScheduleByGroup(
  allSchedule: Lesson[],
  selectedGroupId: number,
): Lesson[] {
  return allSchedule.filter(
    (schedule) => schedule.group_id === selectedGroupId,
  );
}

export function ScheduleCard({
  selectedDate,
  selectedGroupId,
}: {
  selectedDate: string;
  selectedGroupId: number;
}) {
  const [allSchedule, setAllSchedule] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const schedule = useMemo(() => {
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
    <div className="rounded-xl overflow-hidden">
      {selectedDate} {selectedGroupId}
      {isLoading ? (
        <Loader />
      ) : (
        schedule &&
        schedule.map((item, index) => <ScheduleItem key={index} {...item} />)
      )}
      <ErrorBadge errorMessage={errorMessage} />
    </div>
  );
}
