export type MessageDirection = "in" | "out";

export interface LocalSmsMessage {
  id: string;
  direction: MessageDirection;
  phoneNumber: string;
  contactName?: string;
  body: string;
  timestamp: Date;
  read: boolean;
}

export interface LocalCallLog {
  id: string;
  direction: MessageDirection;
  phoneNumber: string;
  contactName?: string;
  duration: number;
  timestamp: Date;
  missed: boolean;
}
