export function getTargetDate() {
  const now = new Date();
  // Сдвигаем на UTC+5 (Тюмень)
  const tyumenNow = new Date(now.getTime() + (5 * 60 * 60 * 1000));
  const currentHour = tyumenNow.getUTCHours();
  
  let targetDate = new Date(tyumenNow);
  if (currentHour >= 17) {
    targetDate = new Date(tyumenNow);
    targetDate.setUTCDate(tyumenNow.getUTCDate() + 1);
  }
  
  // Если воскресенье (день недели 0), перекидываем на понедельник (+1 день)
  if (targetDate.getUTCDay() === 0) {
    targetDate = new Date(targetDate);
    targetDate.setUTCDate(targetDate.getUTCDate() + 1);
  }
  
  return targetDate.toISOString().split('T')[0];
}