import { ApiResponse } from "@/lib/baseApi";

export interface AccountData extends ApiResponse<unknown> {
  // Account-specific data structure will be defined based on API response
  accountInfo?: {
    plan?: string;
    dailyLimit?: number;
    usage?: number;
    resetCountdown?: string;
  };
}