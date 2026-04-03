import { useCallback, useEffect, useState } from "react";
import type { CallLog, SmsMessage, Stats } from "../backend.d";
import { SAMPLE_CALLS_RAW, SAMPLE_SMS_RAW } from "../data/sampleData";
import { useActor } from "./useActor";

export function usePolling(identifier: string) {
  const { actor } = useActor();
  const [smsData, setSmsData] = useState<SmsMessage[]>(SAMPLE_SMS_RAW);
  const [callData, setCallData] = useState<CallLog[]>(SAMPLE_CALLS_RAW);
  const [statsData, setStatsData] = useState<Stats | null>(null);
  const [hasRealData, setHasRealData] = useState(false);

  const fetchData = useCallback(async () => {
    if (!actor || !identifier) return;
    try {
      const [sms, calls, stats] = await Promise.all([
        (actor as any).getSms(identifier) as Promise<SmsMessage[]>,
        (actor as any).getCalls(identifier) as Promise<CallLog[]>,
        (actor as any).getStats(identifier) as Promise<Stats>,
      ]);
      if (sms.length > 0 || calls.length > 0) {
        setSmsData(sms);
        setCallData(calls);
        setHasRealData(true);
      }
      setStatsData(stats);
    } catch (e) {
      console.error("Polling error:", e);
    }
  }, [actor, identifier]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, [fetchData]);

  return {
    smsData: hasRealData ? smsData : SAMPLE_SMS_RAW,
    callData: hasRealData ? callData : SAMPLE_CALLS_RAW,
    statsData,
    hasRealData,
    refetch: fetchData,
  };
}
