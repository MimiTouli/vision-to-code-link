export type SuggestionType = "calendar" | "phone" | "location";

export interface Suggestion {
  id: string;
  type: SuggestionType;
  title: string;
  subtitle: string;
  reason: string;
}
