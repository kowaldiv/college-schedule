export function formatTime(time: string): string {
  // Если время уже в формате "HH:MM", возвращаем как есть
  if (/^\d{2}:\d{2}$/.test(time)) {
    return time;
  }
  
  // Если время в ISO формате "2026-05-20T10:10:00"
  if (time.includes("T")) {
    return time.split("T")[1].slice(0, 5);
  }
  
  // Если что-то другое, возвращаем как есть
  return time;
}