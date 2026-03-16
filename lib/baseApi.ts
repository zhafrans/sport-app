export interface ApiResponse<T = unknown> {
  success: boolean;
  items: T;
  timestamp: string;
  error?: string;
  details?: string;
}