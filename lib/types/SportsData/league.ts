export interface League {
  league: {
    name: string;
    country: string;
    flag: string;
    logo: string;
  };
  matches: Array<{
    id: string;
    title: string;
    timestamp: number;
    status: string;
    status_detail: string;
    round: string;
    teams: {
      home: {
        name: string;
        code: string;
        color: string;
        badge: string;
      };
      away: {
        name: string;
        code: string;
        color: string;
        badge: string;
      };
    };
    score: {
      current: {
        home: number;
        away: number;
      };
      period_1: string;
      period_2: string;
      normal_time: string;
      display: string;
    };
  }>;
}
