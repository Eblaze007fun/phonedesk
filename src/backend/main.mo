import Array "mo:base/Array";
import Buffer "mo:base/Buffer";
import Text "mo:base/Text";
import Int "mo:base/Int";
import Nat "mo:base/Nat";
import Iter "mo:base/Iter";

actor PhoneDesk {

  public type SmsMessage = {
    id: Nat;
    direction: Text;
    phoneNumber: Text;
    contactName: Text;
    body: Text;
    timestamp: Int;
    isRead: Bool;
  };

  public type CallLog = {
    id: Nat;
    direction: Text;
    phoneNumber: Text;
    contactName: Text;
    durationSeconds: Nat;
    timestamp: Int;
  };

  public type Stats = {
    smsCount: Nat;
    callCount: Nat;
  };

  // Stable storage using arrays of tuples
  private stable var smsEntries: [(Text, [SmsMessage])] = [];
  private stable var callEntries: [(Text, [CallLog])] = [];
  private stable var smsCounter: Nat = 0;
  private stable var callCounter: Nat = 0;

  // Helper: get SMS list for identifier
  private func getSmsFor(identifier: Text) : [SmsMessage] {
    for ((key, msgs) in smsEntries.vals()) {
      if (key == identifier) return msgs;
    };
    [];
  };

  // Helper: get call list for identifier
  private func getCallsFor(identifier: Text) : [CallLog] {
    for ((key, calls) in callEntries.vals()) {
      if (key == identifier) return calls;
    };
    [];
  };

  // Helper: update SMS entries for identifier
  private func setSmsFor(identifier: Text, msgs: [SmsMessage]) {
    let buf = Buffer.Buffer<(Text, [SmsMessage])>(smsEntries.size());
    var found = false;
    for ((key, existing) in smsEntries.vals()) {
      if (key == identifier) {
        buf.add((key, msgs));
        found := true;
      } else {
        buf.add((key, existing));
      };
    };
    if (not found) buf.add((identifier, msgs));
    smsEntries := Buffer.toArray(buf);
  };

  // Helper: update call entries for identifier
  private func setCallsFor(identifier: Text, calls: [CallLog]) {
    let buf = Buffer.Buffer<(Text, [CallLog])>(callEntries.size());
    var found = false;
    for ((key, existing) in callEntries.vals()) {
      if (key == identifier) {
        buf.add((key, calls));
        found := true;
      } else {
        buf.add((key, existing));
      };
    };
    if (not found) buf.add((identifier, calls));
    callEntries := Buffer.toArray(buf);
  };

  // Push a new SMS message for an identifier
  public func pushSms(identifier: Text, msg: {
    direction: Text;
    phoneNumber: Text;
    contactName: Text;
    body: Text;
    timestamp: Int;
  }) : async Nat {
    smsCounter += 1;
    let message: SmsMessage = {
      id = smsCounter;
      direction = msg.direction;
      phoneNumber = msg.phoneNumber;
      contactName = msg.contactName;
      body = msg.body;
      timestamp = msg.timestamp;
      isRead = false;
    };
    let existing = getSmsFor(identifier);
    let buf = Buffer.fromArray<SmsMessage>(existing);
    buf.add(message);
    setSmsFor(identifier, Buffer.toArray(buf));
    smsCounter;
  };

  // Push a new call log for an identifier
  public func pushCall(identifier: Text, call: {
    direction: Text;
    phoneNumber: Text;
    contactName: Text;
    durationSeconds: Nat;
    timestamp: Int;
  }) : async Nat {
    callCounter += 1;
    let log: CallLog = {
      id = callCounter;
      direction = call.direction;
      phoneNumber = call.phoneNumber;
      contactName = call.contactName;
      durationSeconds = call.durationSeconds;
      timestamp = call.timestamp;
    };
    let existing = getCallsFor(identifier);
    let buf = Buffer.fromArray<CallLog>(existing);
    buf.add(log);
    setCallsFor(identifier, Buffer.toArray(buf));
    callCounter;
  };

  // Get all SMS messages for an identifier
  public query func getSms(identifier: Text) : async [SmsMessage] {
    getSmsFor(identifier);
  };

  // Get all call logs for an identifier
  public query func getCalls(identifier: Text) : async [CallLog] {
    getCallsFor(identifier);
  };

  // Mark an SMS message as read
  public func markSmsRead(identifier: Text, smsId: Nat) : async Bool {
    let existing = getSmsFor(identifier);
    let buf = Buffer.Buffer<SmsMessage>(existing.size());
    var found = false;
    for (msg in existing.vals()) {
      if (msg.id == smsId) {
        found := true;
        buf.add({ msg with isRead = true });
      } else {
        buf.add(msg);
      };
    };
    setSmsFor(identifier, Buffer.toArray(buf));
    found;
  };

  // Clear all data for an identifier
  public func clearData(identifier: Text) : async () {
    setSmsFor(identifier, []);
    setCallsFor(identifier, []);
  };

  // Get stats for an identifier
  public query func getStats(identifier: Text) : async Stats {
    let smsCount = getSmsFor(identifier).size();
    let callCount = getCallsFor(identifier).size();
    { smsCount; callCount };
  };

  // List all identifiers that have data
  public query func listIdentifiers() : async [Text] {
    let buf = Buffer.Buffer<Text>(smsEntries.size());
    for ((key, _) in smsEntries.vals()) {
      buf.add(key);
    };
    Buffer.toArray(buf);
  };
};
