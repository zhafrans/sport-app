'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useParams } from 'next/navigation';

import { SportDetailEnvelope } from '@/lib/types/SportsData/sportDetail';

async function fetchSportDetail(id: string): Promise<SportDetailEnvelope> {
  const response = await fetch(`/api/sport-detail?id=${encodeURIComponent(id)}`);
  if (!response.ok) {
    throw new Error('Failed to fetch sport detail');
  }
  return response.json();
}

function proxyImage(url?: string | null) {
  if (!url) return '';
  return `/api/image?url=${encodeURIComponent(url)}`;
}

export default function SportDetailPage() {
  const params = useParams<{ id: string }>();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const { data, isLoading, error } = useQuery<SportDetailEnvelope>({
    queryKey: ['sport-detail', id],
    queryFn: () => fetchSportDetail(id ?? ''),
    enabled: Boolean(id),
  });

  const detail = data?.data?.data;
  const match = detail?.match_info;
  const venue = detail?.info?.venue;
  const managers = detail?.info?.managers;
  const sources = detail?.sources;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-semibold text-gray-600 transition hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
        >
          ← Back to matches
        </Link>
        <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
          Match Detail
        </span>
      </div>

      {isLoading && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 text-gray-500 shadow-sm dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
          Loading match detail...
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800 shadow-sm dark:border-red-800 dark:bg-red-900/20 dark:text-red-200">
          Error loading detail: {error instanceof Error ? error.message : 'Unknown error'}
        </div>
      )}

      {match && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                  {match.league.name} • {match.league.round}
                </div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {match.title}
                </h1>
                <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {match.league.country} • {match.league.season}
                </div>
              </div>
              <div className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold uppercase text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                {match.status} {match.status_detail ? `• ${match.status_detail}` : ''}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
              <div className="flex items-center gap-3">
                <img
                  src={proxyImage(match.teams.home.badge)}
                  alt={`${match.teams.home.name} logo`}
                  className="h-12 w-12 rounded-full bg-white p-1 shadow-sm ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-700"
                />
                <div>
                  <div className="text-xs uppercase tracking-wide text-gray-400 dark:text-gray-500">Home</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">{match.teams.home.name}</div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="rounded-full bg-gray-900 px-6 py-3 text-3xl font-bold tabular-nums text-white shadow-md shadow-gray-900/20 dark:bg-white dark:text-gray-900">
                  {match.score.current.home} - {match.score.current.away}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 md:text-right">
                <div>
                  <div className="text-xs uppercase tracking-wide text-gray-400 dark:text-gray-500">Away</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">{match.teams.away.name}</div>
                </div>
                <img
                  src={proxyImage(match.teams.away.badge)}
                  alt={`${match.teams.away.name} logo`}
                  className="h-12 w-12 rounded-full bg-white p-1 shadow-sm ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-700"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Venue</h2>
              {venue ? (
                <>
                  <div className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                    <div className="font-semibold text-gray-900 dark:text-white">{venue.stadium}</div>
                    <div>{venue.city}, {venue.country}</div>
                    <div>Capacity: {venue.capacity}</div>
                  </div>
                  {venue.image && (
                    <img
                      src={proxyImage(venue.image)}
                      alt={venue.stadium}
                      className="mt-4 h-40 w-full rounded-xl object-cover"
                    />
                  )}
                </>
              ) : (
                <div className="mt-3 text-sm text-gray-500 dark:text-gray-400">No venue data.</div>
              )}
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Managers</h2>
              {managers ? (
                <div className="mt-4 space-y-4 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-3">
                    <img
                      src={proxyImage(managers.home.photo)}
                      alt={managers.home.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">{managers.home.name}</div>
                      <div>{managers.home.country}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <img
                      src={proxyImage(managers.away.photo)}
                      alt={managers.away.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">{managers.away.name}</div>
                      <div>{managers.away.country}</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">No manager data.</div>
              )}
            </div>
          </div>

          {sources && sources.length > 0 && (
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Live Stream</h2>
              <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
                <iframe
                  src={sources[0].embedUrl}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  allow="autoplay; fullscreen; encrypted-media"
                  allowFullScreen
                />
              </div>
              <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Source: {sources[0].source} {sources[0].hd ? '• HD' : ''}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
