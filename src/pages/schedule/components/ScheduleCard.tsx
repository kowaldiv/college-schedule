import { useEffect, useMemo, useState } from "react";
import { ScheduleItem } from "./ScheduleItem";
import { type ScheduleDto } from "@/src/api/schedule.api";
import { ErrorBadge } from "@/src/ui/components/atoms/ErrorBadge";
import { Loader } from "@/src/ui/components/atoms/Loader";
import { mockSchedule } from "@/src/api/test.data";

function getScheduleByGroup(
  allSchedule: ScheduleDto[],
  selectedGroup: string,
): ScheduleDto | undefined {
  return allSchedule.find((schedule) => schedule.groupName === selectedGroup);
}

export function ScheduleCard({
  selectedDate,
  selectedGroup,
}: {
  selectedDate: string;
  selectedGroup: string;
}) {
  const [allSchedule, setAllSchedule] = useState<ScheduleDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage] = useState<string | null>(null);  // вернуть потом!!!!! TODO:

  const schedule = useMemo(
    () => getScheduleByGroup(allSchedule, selectedGroup),
    [allSchedule, selectedGroup],
  );

  useEffect(() => {
    async function handleGetSchedule() {
      setIsLoading(true);
      // const result = await scheduleApi.getSchedule({ date: selectedDate });
      const result = { success: true, data: mockSchedule};
      setIsLoading(false);
      if (!result.success) {
        // setErrorMessage(result.userMessage);
        return;
      } else {
        setAllSchedule(result.data);
      }
    }
    handleGetSchedule();
  }, [selectedDate]);

  return (
    <div className="rounded-xl overflow-hidden"> 
    {selectedDate} {selectedGroup}
      {isLoading ? (
        <Loader />
      ) : (
        schedule &&
        schedule.lessons.map((item, index) => (
          <ScheduleItem key={index} {...item} />
        ))
      )}
      <ErrorBadge errorMessage={errorMessage} />
    </div>
  );
}
