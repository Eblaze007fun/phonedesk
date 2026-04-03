export interface SmsMessage {
  id: bigint;
  direction: string;
  phoneNumber: string;
  contactName: string;
  body: string;
  timestamp: bigint;
  isRead: boolean;
}

export interface CallLog {
  id: bigint;
  direction: string;
  phoneNumber: string;
  contactName: string;
  durationSeconds: bigint;
  timestamp: bigint;
}

export interface Stats {
  smsCount: bigint;
  callCount: bigint;
}

export interface backendInterface {
  pushSms(identifier: string, msg: {
    direction: string;
    phoneNumber: string;
    contactName: string;
    body: string;
    timestamp: bigint;
  }): Promise<bigint>;

  pushCall(identifier: string, call: {
    direction: string;
    phoneNumber: string;
    contactName: string;
    durationSeconds: bigint;
    timestamp: bigint;
  }): Promise<bigint>;

  getSms(identifier: string): Promise<SmsMessage[]>;
  getCalls(identifier: string): Promise<CallLog[]>;
  markSmsRead(identifier: string, smsId: bigint): Promise<boolean>;
  clearData(identifier: string): Promise<void>;
  getStats(identifier: string): Promise<Stats>;
  listIdentifiers(): Promise<string[]>;
}
