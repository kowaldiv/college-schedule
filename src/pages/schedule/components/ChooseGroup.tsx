import { type Group } from "@/src/api/schedule.api";
import { mockGroups } from "@/src/api/test.data";
import { Dropdown } from "@/src/ui/components/atoms/Dropdown";
import { ErrorBadge } from "@/src/ui/components/atoms/ErrorBadge";
import { Typography } from "@/src/ui/components/atoms/Typography";
import { memo, useEffect, useMemo, useState } from "react";

interface WeekDaysProps {
  onSelectGroup: (date: string) => void;
}

export const ChooseGroup = memo(function ChooseGroup({
  onSelectGroup,
}: WeekDaysProps) {
  const [groups, setGroups] = useState<Group[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage] = useState<string | null>(null); // вернуть потом!!!!! TODO:
  const [selectedGroup, setSelectedGroup] = useState<string>("");

  const groupOptions = useMemo(
    () =>
      groups.map((group) => ({
        label: group.name,
        value: group.name,
      })),
    [groups],
  );

  useEffect(() => {
    async function handleGetGroups() {
      setIsLoading(true);
      // const result = await scheduleApi.getgroups();
      const result = { success: true, data: mockGroups };
      setIsLoading(false);
      if (!result.success) {
        // setErrorMessage(result.userMessage);
        return;
      } else {
        setGroups(result.data);
      }
    }
    handleGetGroups();
  }, []);

  const handleGroupChange = (value: string) => {
    setSelectedGroup(value);
    onSelectGroup(value);
  };

  return (
    <div className="flex justify-center gap-2 pb-4 sm:px-4">
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-4">
          <Typography variant="body1" color="muted" align="center">
            Группа:
          </Typography>
          <Dropdown
            className="min-w-40"
            disabled={isLoading}
            value={selectedGroup}
            onChange={handleGroupChange}
            options={groupOptions}
          />
        </div>
        <ErrorBadge errorMessage={errorMessage} />
      </div>
    </div>
  );
});
