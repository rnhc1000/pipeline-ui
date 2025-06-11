export interface ClickEvent {
  timestamp: string;
  buttonId: string;
  userAgent: string;
  cookieData: Record<string, string>;
}
