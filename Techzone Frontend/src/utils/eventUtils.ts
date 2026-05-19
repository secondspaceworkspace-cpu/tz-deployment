import { TechEvent } from '../data/events';

/**
 * Checks if an event has already passed based on its date and time.
 * Handles formats like "4:00 PM IST" or "9:00 AM – 5:00 PM IST".
 */
export function isEventExpired(event: TechEvent): boolean {
  if (!event.date) return true;

  try {
    // 1. Get the start time from the time string
    // Example: "4:00 PM IST" -> "4:00 PM"
    // Example: "9:00 AM – 5:00 PM IST" -> "9:00 AM"
    const timePart = event.time?.split(/[–-]/)[0]?.split('IST')[0]?.trim();
    
    // 2. Create a Date object for the event
    // If no time is provided, assume end of day (23:59:59)
    let eventDateTime: Date;
    
    if (timePart) {
      // Create a combined date-time string
      // Date is "YYYY-MM-DD", time is "HH:MM AM/PM"
      eventDateTime = new Date(`${event.date} ${timePart}`);
      
      // If the parsed date is invalid (e.g. browser doesn't like "2026-05-16 4:00 PM")
      // We can try to parse manually
      if (isNaN(eventDateTime.getTime())) {
        // Fallback: just use the date and assume midnight of next day
        eventDateTime = new Date(event.date);
        eventDateTime.setHours(23, 59, 59, 999);
      }
    } else {
      // No time, assume end of day
      eventDateTime = new Date(event.date);
      eventDateTime.setHours(23, 59, 59, 999);
    }

    // 3. Compare with current time
    // Note: This uses the client's local time. 
    // Ideally we'd use IST consistently, but local time is usually what users expect 
    // unless the event is strictly online and time-locked.
    return new Date().getTime() > eventDateTime.getTime();
  } catch (e) {
    console.error("Error parsing event expiry:", e);
    return false; // Better to show it than hide it if we're not sure
  }
}

/**
 * Filters a list of events to remove expired ones.
 */
export function filterExpiredEvents(events: TechEvent[]): TechEvent[] {
  return events.filter(event => !isEventExpired(event));
}
