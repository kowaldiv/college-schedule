import { api } from "./http-client";

export interface Group {
  id: number;
  name: string;
}

export interface Lesson {
  subjectName: string;
  teacherName: string;
  classroom: string;
  startTime: string;
  endTime: string;
}

export interface GetScheduleParams {
  // groupName: string;
  date: string;
}

export interface ScheduleDto {
  groupName: string;
  lessons: Lesson[];
}

export const scheduleApi = {
  // Получить группы
  getgroups: () => api.get<Group[]>(`/group`),

  // Получить расписание группы
  getSchedule: (params: GetScheduleParams) =>
    api.get<ScheduleDto[]>(
      `/schedule?institution_id=1&date=${params.date}`,
    ),
};
