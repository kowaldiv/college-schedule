import type { Group, ScheduleDto } from "./schedule.api";

export const mockGroups: Group[] = [
  // ИСиП (Информационные системы и программирование)
  { id: 1, name: "ИСиП-11" },
  { id: 2, name: "ИСиП-12" },
  { id: 3, name: "ИСиП-21" },
  { id: 4, name: "ИСиП-22" },
  { id: 5, name: "ИСиП-31" },
  { id: 6, name: "ИСиП-32" },
  { id: 7, name: "ИСиП-41" },
  { id: 8, name: "ИСиП-42" },

  // МЕЗ (Мехатроника и робототехника)
  { id: 9, name: "МЕЗ-11" },
  { id: 10, name: "МЕЗ-12" },
  { id: 11, name: "МЕЗ-21" },
  { id: 12, name: "МЕЗ-22" },
  { id: 13, name: "МЕЗ-31" },
  { id: 14, name: "МЕЗ-41" },
];

export const mockSchedule: ScheduleDto[] = [
  {
    groupName: "ИСиП-11",
    lessons: [
      {
        subjectName: "Основы программирования",
        teacherName: "Петров Б.В.",
        classroom: "311",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Математический анализ",
        teacherName: "Иванова А.А.",
        classroom: "201",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Введение в ИТ",
        teacherName: "Сидорова Е.Н.",
        classroom: "205",
        startTime: "13:00",
        endTime: "14:30",
      },
    ],
  },
  {
    groupName: "ИСиП-12",
    lessons: [
      {
        subjectName: "Основы программирования",
        teacherName: "Петров Б.В.",
        classroom: "312",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Математический анализ",
        teacherName: "Иванова А.А.",
        classroom: "202",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Дискретная математика",
        teacherName: "Васильев Е.А.",
        classroom: "203",
        startTime: "13:00",
        endTime: "14:30",
      },
      {
        subjectName: "Английский язык",
        teacherName: "Смирнова О.В.",
        classroom: "107",
        startTime: "14:40",
        endTime: "16:10",
      },
    ],
  },
  {
    groupName: "ИСиП-21",
    lessons: [
      {
        subjectName: "Объектно-ориентированное программирование",
        teacherName: "Петров Б.В.",
        classroom: "311",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Базы данных",
        teacherName: "Сидорова Е.Н.",
        classroom: "205",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Операционные системы",
        teacherName: "Козлов С.И.",
        classroom: "215",
        startTime: "13:00",
        endTime: "14:30",
      },
      {
        subjectName: "Физическая культура",
        teacherName: "Зайцев Д.С.",
        classroom: "Спортзал",
        startTime: "14:40",
        endTime: "16:10",
      },
    ],
  },
  {
    groupName: "ИСиП-22",
    lessons: [
      {
        subjectName: "Объектно-ориентированное программирование",
        teacherName: "Петров Б.В.",
        classroom: "312",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Базы данных",
        teacherName: "Сидорова Е.Н.",
        classroom: "206",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Компьютерные сети",
        teacherName: "Тимофеев Р.Н.",
        classroom: "305",
        startTime: "13:00",
        endTime: "14:30",
      },
    ],
  },
  {
    groupName: "ИСиП-31",
    lessons: [
      {
        subjectName: "Разработка веб-приложений",
        teacherName: "Соколова М.И.",
        classroom: "408",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Технологии программирования",
        teacherName: "Лебедева А.И.",
        classroom: "310",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Защита информации",
        teacherName: "Крылов П.М.",
        classroom: "314",
        startTime: "13:00",
        endTime: "14:30",
      },
    ],
  },
  {
    groupName: "ИСиП-32",
    lessons: [
      {
        subjectName: "Разработка веб-приложений",
        teacherName: "Соколова М.И.",
        classroom: "409",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Мобильная разработка",
        teacherName: "Морозов Д.А.",
        classroom: "315",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Системный анализ",
        teacherName: "Воробьева Н.Ю.",
        classroom: "207",
        startTime: "13:00",
        endTime: "14:30",
      },
      {
        subjectName: "Английский язык",
        teacherName: "Смирнова О.В.",
        classroom: "108",
        startTime: "14:40",
        endTime: "16:10",
      },
    ],
  },
  {
    groupName: "ИСиП-41",
    lessons: [
      {
        subjectName: "Управление проектами",
        teacherName: "Громов А.С.",
        classroom: "401",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Тестирование ПО",
        teacherName: "Кукушкина Т.В.",
        classroom: "309",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Выпускная квалификационная работа",
        teacherName: "Петров Б.В.",
        classroom: "311",
        startTime: "13:00",
        endTime: "14:30",
      },
    ],
  },
  {
    groupName: "ИСиП-42",
    lessons: [
      {
        subjectName: "Управление проектами",
        teacherName: "Громов А.С.",
        classroom: "402",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Технологии искусственного интеллекта",
        teacherName: "Лебедева А.И.",
        classroom: "310",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Преддипломная практика",
        teacherName: "Сидорова Е.Н.",
        classroom: "205",
        startTime: "13:00",
        endTime: "14:30",
      },
      {
        subjectName: "Физическая культура",
        teacherName: "Зайцев Д.С.",
        classroom: "Спортзал",
        startTime: "14:40",
        endTime: "16:10",
      },
    ],
  },

  // ===== МЕЗ =====
  {
    groupName: "МЕЗ-11",
    lessons: [
      {
        subjectName: "Физика",
        teacherName: "Николаев В.П.",
        classroom: "104",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Инженерная графика",
        teacherName: "Сергеев А.В.",
        classroom: "116",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Математика",
        teacherName: "Иванова А.А.",
        classroom: "201",
        startTime: "13:00",
        endTime: "14:30",
      },
      {
        subjectName: "Введение в мехатронику",
        teacherName: "Кузнецов И.П.",
        classroom: "103",
        startTime: "14:40",
        endTime: "16:10",
      },
    ],
  },
  {
    groupName: "МЕЗ-12",
    lessons: [
      {
        subjectName: "Физика",
        teacherName: "Николаев В.П.",
        classroom: "105",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Инженерная графика",
        teacherName: "Сергеев А.В.",
        classroom: "117",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Информатика",
        teacherName: "Петров Б.В.",
        classroom: "311",
        startTime: "13:00",
        endTime: "14:30",
      },
    ],
  },
  {
    groupName: "МЕЗ-21",
    lessons: [
      {
        subjectName: "Электротехника",
        teacherName: "Соловьев Д.Ю.",
        classroom: "301",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Программирование контроллеров",
        teacherName: "Петров Б.В.",
        classroom: "311",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Механика",
        teacherName: "Белов С.М.",
        classroom: "115",
        startTime: "13:00",
        endTime: "14:30",
      },
      {
        subjectName: "Английский язык",
        teacherName: "Смирнова О.В.",
        classroom: "107",
        startTime: "14:40",
        endTime: "16:10",
      },
    ],
  },
  {
    groupName: "МЕЗ-22",
    lessons: [
      {
        subjectName: "Электротехника",
        teacherName: "Соловьев Д.Ю.",
        classroom: "302",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Схемотехника",
        teacherName: "Новиков А.А.",
        classroom: "303",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Теория автоматического управления",
        teacherName: "Медведев В.Н.",
        classroom: "304",
        startTime: "13:00",
        endTime: "14:30",
      },
    ],
  },
  {
    groupName: "МЕЗ-31",
    lessons: [
      {
        subjectName: "Робототехника",
        teacherName: "Кузнецов И.П.",
        classroom: "103",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Микропроцессорные системы",
        teacherName: "Петров Б.В.",
        classroom: "311",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Проектирование мехатронных систем",
        teacherName: "Сергеев А.В.",
        classroom: "116",
        startTime: "13:00",
        endTime: "14:30",
      },
      {
        subjectName: "Физическая культура",
        teacherName: "Зайцев Д.С.",
        classroom: "Спортзал",
        startTime: "14:40",
        endTime: "16:10",
      },
    ],
  },
  {
    groupName: "МЕЗ-41",
    lessons: [
      {
        subjectName: "Дипломное проектирование",
        teacherName: "Кузнецов И.П.",
        classroom: "103",
        startTime: "09:00",
        endTime: "10:30",
      },
      {
        subjectName: "Управление в технических системах",
        teacherName: "Медведев В.Н.",
        classroom: "304",
        startTime: "10:40",
        endTime: "12:10",
      },
      {
        subjectName: "Техническая эксплуатация",
        teacherName: "Белов С.М.",
        classroom: "115",
        startTime: "13:00",
        endTime: "14:30",
      },
    ],
  },
];
