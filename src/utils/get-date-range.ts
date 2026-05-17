export function getDateRange() {
  const today = new Date();
  const result = [];
  let daysAdded = 0;
  let offset = -2;
  
  while (daysAdded < 6) {
    const date = new Date(today);
    date.setDate(today.getDate() + offset);
    
    const dayOfWeek = date.getDay();
    
    // Пропускаем воскресенье (0)
    if (dayOfWeek !== 0) {
      const dayNames = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
      
      result.push({
        date: String(date.getDate()).padStart(2, '0'),
        day: dayNames[dayOfWeek],
        fullDate: date.toISOString().split('T')[0]
      });
      daysAdded++;
    }
    
    offset++;
  }
  
  return result;
}