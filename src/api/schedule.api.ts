import { api } from "./http-client";

export interface LessonDto {
  subjectName: string;
  teacherName: string;
  classroom: string;
  startTime: string;
  endTime: string;
}

export interface ScheduleDto {
  groupName: string;
  lessons: LessonDto[];
}

// то какие данные нам нужны для запроса
export interface GetScheduleParams {
  groupName: string;
  date: number;
}

export const scheduleApi = {
  // Получить расписание группы
  getSchedule: (params: GetScheduleParams) => 
    api.get<ScheduleDto>(`/schedule?groupName=${params.groupName}&date=${params.date}`),
};