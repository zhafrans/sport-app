'use client';

import { useQuery } from "@tanstack/react-query";
import Navbar from "./components/Navbar";
import { SportsData } from "@/lib/types/SportsData/api";
import { League } from "@/lib/types/SportsData/league";
import Link from "next/link";

async function fetchSportsData(): Promise<SportsData> {
  const response = await fetch('/api/sports?type=matches');
  if (!response.ok) {
    throw new Error('Failed to fetch sports data');
  }
  return response.json();
}

function proxyImage(url?: string | null) {
  if (!url) return '';
  return `/api/image?url=${encodeURIComponent(url)}`;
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
                        {league.league.flag && (
                          <img 
                            src={proxyImage(league.league.flag)} 
                            alt={`${league.league.country} flag`}
                            className="ml-2 inline-block h-4 w-6 object-cover rounded-[1px]"
                            loading="lazy"
                          />
                        )}
                      </h3>
                      {league.matches.map((match, matchIndex) => (
                        <Link
                          key={matchIndex}
                          href={`/sport-detail/${match.id}`}
                          className="group relative block overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-white via-white to-gray-50 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-lime-400/60 dark:border-gray-700 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800"
                          aria-label={`View details for ${match.title}`}
                        >
                          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-lime-400 via-emerald-400 to-sky-400 opacity-70" />

                          <div className="mb-4 flex items-center justify-between">
                            <div className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                              Scoreboard
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {match.status === 'LIVE' || match.status === 'IN_PROGRESS' ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-800 ring-1 ring-green-200 dark:bg-green-900/40 dark:text-green-200 dark:ring-green-800">
                                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-600 dark:bg-green-300" />
                                  LIVE {match.status_detail}
                                </span>
                              ) : match.status === 'FINISHED' ? (
                                <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600 ring-1 ring-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:ring-gray-700">
                                  FT
                                </span>
                              ) : (
                                <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-800 ring-1 ring-blue-200 dark:bg-blue-900/40 dark:text-blue-200 dark:ring-blue-800">
                                  {match.status}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col gap-3 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
                            <div className="order-1 hidden w-full flex-col gap-1 md:flex md:order-none">
                              <span className="text-xs uppercase tracking-wide text-gray-400 dark:text-gray-500">
                                Home
                              </span>
                              <div className="flex items-center gap-2 md:justify-start">
                                <img
                                  src={proxyImage(match.teams.home.badge)}
                                  alt={`${match.teams.home.name} logo`}
                                  className="h-7 w-7 rounded-full bg-white p-0.5 shadow-sm ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-700"
                                  loading="lazy"
                                />
                                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                                  {match.teams.home.name}
                                </span>
                              </div>
                            </div>

                            <div className="order-2 md:order-none md:col-start-2">
                              <div className="flex flex-col gap-2 md:hidden">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <img
                                      src={proxyImage(match.teams.home.badge)}
                                      alt={`${match.teams.home.name} logo`}
                                      className="h-6 w-6 rounded-full bg-white p-0.5 shadow-sm ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-700"
                                      loading="lazy"
                                    />
                                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                                      {match.teams.home.name}
                                    </span>
                                  </div>
                                  <span className="text-2xl font-bold tabular-nums text-gray-900 dark:text-white">
                                    {match.score.current.home}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <img
                                      src={proxyImage(match.teams.away.badge)}
                                      alt={`${match.teams.away.name} logo`}
                                      className="h-6 w-6 rounded-full bg-white p-0.5 shadow-sm ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-700"
                                      loading="lazy"
                                    />
                                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                                      {match.teams.away.name}
                                    </span>
                                  </div>
                                  <span className="text-2xl font-bold tabular-nums text-gray-900 dark:text-white">
                                    {match.score.current.away}
                                  </span>
                                </div>
                              </div>

                              <div className="hidden md:flex md:items-center md:justify-center">
                                <div className="flex items-center gap-3 rounded-full bg-gray-900 px-5 py-2 text-white shadow-md shadow-gray-900/20 ring-1 ring-gray-900/10 dark:bg-white dark:text-gray-900 dark:ring-white/20">
                                  <span className="text-2xl font-bold tabular-nums">
                                    {match.score.current.home}
                                  </span>
                                  <span className="text-lg font-semibold text-gray-300 dark:text-gray-500">
                                    -
                                  </span>
                                  <span className="text-2xl font-bold tabular-nums">
                                    {match.score.current.away}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="order-3 hidden w-full flex-col gap-1 md:flex md:order-none md:col-start-3 md:text-right">
                              <span className="text-xs uppercase tracking-wide text-gray-400 dark:text-gray-500">
                                Away
                              </span>
                              <div className="flex items-center gap-2 md:justify-end">
                                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                                  {match.teams.away.name}
                                </span>
                                <img
                                  src={proxyImage(match.teams.away.badge)}
                                  alt={`${match.teams.away.name} logo`}
                                  className="h-7 w-7 rounded-full bg-white p-0.5 shadow-sm ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-700"
                                  loading="lazy"
                                />
                              </div>
                            </div>

                          </div>
                        </Link>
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
