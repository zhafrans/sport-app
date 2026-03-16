import { ApiResponse } from "../../baseApi";
import { League } from "./league";

export interface SportsData extends ApiResponse {
  success: boolean;
  data: {
    success: boolean;
    filters: {
      sport: string;
      status: string;
      date: string;
    };
    total_leagues: number;
    total_matches: number;
    data: League[];
  };
}
