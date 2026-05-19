import { scheduleApi, type Group } from "@/src/api/schedule.api";
import { Dropdown } from "@/src/ui/components/atoms/Dropdown";
import { ErrorBadge } from "@/src/ui/components/molecules/ErrorBadge";
import { Typography } from "@/src/ui/components/atoms/Typography";
import { memo, useEffect, useMemo, useState } from "react";

interface WeekDaysProps {
  onSelectGroup: ({
    selectedGroupId,
    selectedGroupName,
  }: {
    selectedGroupId: number;
    selectedGroupName: string;
  }) => void;
}

export const ChooseGroup = memo(function ChooseGroup({
  onSelectGroup,
}: WeekDaysProps) {
  const [groups, setGroups] = useState<Group[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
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
      const result = await scheduleApi.getgroups();
      setIsLoading(false);
      if (!result.success) {
        setErrorMessage(result.userMessage);
        return;
      } else {
        setGroups(result.data);
      }
    }
    handleGetGroups();
  }, []);

  const handleGroupChange = (groupName: string | number) => {
    const name = String(groupName);
    setSelectedGroup(name);

    // Находим группу по названию и передаём id
    const selectedGroup = groups.find((group) => group.name === name);
    if (selectedGroup) {
      onSelectGroup({
        selectedGroupId: selectedGroup.id,
        selectedGroupName: selectedGroup.name,
      });
    }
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
