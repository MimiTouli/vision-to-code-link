export type ReminderType = "calendar" | "phone" | "location";

export interface Reminder {
  id: string;
  type: ReminderType;
  title: string;
  subtitle: string;
}
