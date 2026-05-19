import { api } from "./http-client";

export interface Group {
  id: number;
  name: string;
}

export interface Lesson {
  id: number;
  name: string; // subjectName
  cab_num: string; // classroom
  teacher_name: string; // teacherName
  start_time: string; // startTime (ISO формат)
  end_time: string; // endTime (ISO формат)
  num: number; // номер пары
  group_id: number;
  institution_id: number;
}

export interface GetScheduleParams {
  // groupName: string;
  date: string;
}

export const scheduleApi = {
  // Получить группы
  getgroups: () => api.get<Group[]>(`/group?institution_id=1`),

  // Получить расписание группы
  getSchedule: (params: GetScheduleParams) => {
    console.log(params);
    return api.get<Lesson[]>(`/lessons?institution_id=1&date=2026-01-20`);
  },
};
