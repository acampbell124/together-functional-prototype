export type ReminderType = 'call' | 'text' | 'none';

export const REMINDER_LABELS: Record<ReminderType, string> = {
  call: 'Phone call',
  text: 'Text',
  none: 'No reminder',
};

export interface CalendarEntry {
  eventId: number;
  friendName: string | null; // null = going alone
  reminder: ReminderType;
}
