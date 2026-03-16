'use client';

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Navbar from "./components/Navbar";
import { SportsData } from "@/lib/types/SportsData/api";
import { League } from "@/lib/types/SportsData/league";

async function fetchSportsData(): Promise<SportsData> {
  const response = await fetch('/api/sports?type=matches');
  if (!response.ok) {
    throw new Error('Failed to fetch sports data');
  }
  return response.json();
}

export default function Home() {
  const { data, isLoading, error } = useQuery<SportsData>({
    queryKey: ['sports', 'matches'],
    queryFn: fetchSportsData,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  console.log(data?.data.data[1].league.name);


  return (
    <div>
      <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8">
            <a href="#" title="" className="flex text-xl">
              <span className="font-bold text-gray-700 dark:text-gray-200">Sport</span>
              <span className="text-lime-600 dark:text-lime-500">.ZZZ</span>
            </a>

            <div className="flex flex-1 items-center justify-end md:justify-between">
             <Navbar />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-white p-6 shadow-lg dark:bg-gray-900 dark:border dark:border-gray-800">
            <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Result</h2>
            
            {isLoading && (
              <div className="flex justify-center py-8">
                <div className="text-gray-500 dark:text-gray-400">Loading matches...</div>
              </div>
            )}
            
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
                <div className="text-red-800 dark:text-red-200">
                  Error loading matches: {error instanceof Error ? error.message : 'Unknown error'}
                </div>
              </div>
            )}
            
            {data && (
              <div className="space-y-4">
                {data.success && data.data && data.data.data && Array.isArray(data.data.data) ? (
                  data.data.data.map((league: League, index: number) => (
                    <div key={index} className="space-y-2">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                        {league.league.name} - {league.league.country}
                        <img 
                          src={league.league.flag} 
                          alt={`${league.league.country} flag`}
                          className="ml-2 inline-block h-4 w-6 object-cover rounded-[1px]"
                        />
                      </h3>
                      {league.matches.map((match, matchIndex) => (
                        <div key={matchIndex} className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <span className="font-medium text-gray-900 dark:text-white">
                                {match.teams.home.name}
                              </span>
                              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                                {match.score.current.home}
                              </span>
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {match.status === 'LIVE' || match.status === 'IN_PROGRESS' ? (
                                <span className="bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                                  LIVE {match.status_detail}
                                </span>
                              ) : match.status === 'FINISHED' ? (
                                <span className="bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                                  FT
                                </span>
                              ) : (
                                <span className="bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                  {match.status}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center space-x-3">
                              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                                {match.score.current.away}
                              </span>
                              <span className="font-medium text-gray-900 dark:text-white">
                                {match.teams.away.name}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    No matches available
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

    </div>
  );
}