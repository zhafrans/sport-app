export interface SportDetailEnvelope {
  success: boolean;
  data: {
    success: boolean;
    data: {
      match_info: {
        id: string;
        title: string;
        timestamp: number;
        status: string;
        status_detail: string;
        league: {
          name: string;
          season: string;
          round: string;
          country: string;
          flag: string;
          logo: string;
        };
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
        time_info: {
          injury_time_1: string | null;
          injury_time_2: string | null;
          period_start: number | null;
        };
      };
      sources: Array<{
        id: string;
        streamNo: number;
        embedUrl: string;
        source: string;
        hd: boolean;
        language: string;
      }>;
      info: {
        venue: {
          stadium: string;
          city: string;
          country: string;
          image: string;
          capacity: number;
          coordinates: {
            lat: number;
            lng: number;
          };
        };
        referee: string | null;
        managers: {
          home: {
            name: string;
            country: string;
            photo: string;
          };
          away: {
            name: string;
            country: string;
            photo: string;
          };
        };
      };
    };
  };
  timestamp: string;
}
