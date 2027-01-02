"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  FolderSimple,
  GitFork,
  Info,
  Star,
} from "@phosphor-icons/react";
import type {
  GitHubActivityData,
  GitHubContributionDay,
} from "@/types/portfolio";
import { AnimateInUp } from "@/components/ui/MotionPrimitives";

const GITHUB_PROFILE_URL = "https://github.com/alzahraramadhani";
const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-base border border-stroke-elements/70",
  1: "bg-[#3b3054] light:bg-[#e1d9f7]",
  2: "bg-[#6b52a8] light:bg-[#bba6ef]",
  3: "bg-[#a992df] light:bg-[#8d6fe3]",
  4: "bg-[linear-gradient(135deg,var(--accent)_0%,var(--secondary)_100%)] shadow-[0_0_8px_var(--secondary-rgba)]",
};

interface MonthLabel {
  label: string;
  weekIndex: number;
}

interface TooltipState {
  day: GitHubContributionDay;
  x: number;
  y: number;
}

function formatContributionDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function buildWeeks(contributions: GitHubContributionDay[]): {
  weeks: Array<Array<GitHubContributionDay | null>>;
  monthLabels: MonthLabel[];
} {
  if (contributions.length === 0) {
    return { weeks: [], monthLabels: [] };
  }

  const firstDay = new Date(`${contributions[0].date}T00:00:00Z`).getUTCDay();
  const padded: Array<GitHubContributionDay | null> = [
    ...Array.from<null>({ length: firstDay }).fill(null),
    ...contributions,
  ];

  const weeks: Array<Array<GitHubContributionDay | null>> = [];
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);
    weeks.push(slice);
  }

  const rawLabels: MonthLabel[] = [];
  let prevMonth = -1;

  weeks.forEach((week, weekIndex) => {
    const firstValidDay = week.find((d): d is GitHubContributionDay => d !== null);
    if (!firstValidDay) return;
    const month = new Date(`${firstValidDay.date}T00:00:00Z`).getUTCMonth();
    if (month !== prevMonth) {
      rawLabels.push({ label: MONTH_NAMES[month], weekIndex });
      prevMonth = month;
    }
  });

  const trimmedLabels =
    rawLabels.length >= 2 &&
    rawLabels[0].weekIndex === 0 &&
    rawLabels[1].weekIndex <= 2
      ? rawLabels.slice(1)
      : rawLabels;

  const monthLabels: MonthLabel[] = [];
  for (const item of trimmedLabels) {
    const lastLabel = monthLabels[monthLabels.length - 1];
    if (!lastLabel || item.weekIndex - lastLabel.weekIndex >= 3) {
      monthLabels.push(item);
    }
  }

  return { weeks, monthLabels };
}

function GithubSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-[13.5rem] w-full rounded-[1.4rem] bg-black/10 light:bg-black/5" />
      <div className="mt-[1.8rem] flex flex-wrap items-center justify-between gap-[1.2rem]">
        <div className="h-[1.6rem] w-[32rem] max-w-full rounded-full bg-black/10 light:bg-black/5" />
        <div className="h-[1.6rem] w-[14rem] rounded-full bg-black/10 light:bg-black/5" />
      </div>
      <div className="border-stroke-elements mt-[3rem] border-t pt-[2.8rem]">
        <div className="h-[1.6rem] w-[20rem] rounded-full bg-black/10 light:bg-black/5" />
        <div className="3xl:grid-cols-3 mt-[2rem] grid grid-cols-1 gap-[1.6rem] md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-pf-m border-stroke-elements bg-base h-[16.5rem] border"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function GithubActivity() {
  const [data, setData] = useState<GitHubActivityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const heatmapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;

    async function loadActivity() {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as GitHubActivityData;
        if (active) {
          setData(json);
          setError(false);
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadActivity();
    return () => {
      active = false;
    };
  }, []);

  const { weeks, monthLabels } = useMemo(
    () => buildWeeks(data?.contributions ?? []),
    [data]
  );

  const handleCellEnter = (
    target: HTMLElement,
    day: GitHubContributionDay
  ) => {
    const container = heatmapRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    const cellRect = target.getBoundingClientRect();
    const rawX = cellRect.left - containerRect.left + cellRect.width / 2;
    const clampedX = Math.max(115, Math.min(rawX, containerRect.width - 115));
    const y = cellRect.top - containerRect.top - 8;
    setTooltip({ day, x: clampedX, y });
  };

  return (
    <div className="3xl:pr-[10rem] 3xl:pl-[5rem] relative px-[1.5rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
      {/* Header matching Tech Stack & Tools */}
      <div>
        <AnimateInUp>
          <h3>GitHub Contribution Activity</h3>
        </AnimateInUp>
        <AnimateInUp delay={0.06}>
          <p className="small text-t-medium mt-[1rem]">
            Live coding activity and pinned repositories synced directly from my
            GitHub.
          </p>
        </AnimateInUp>
      </div>

      {/* Main Container */}
      <AnimateInUp delay={0.1} className="mt-[3rem] 2xl:mt-[3.6rem]">
        <div className="rounded-pf-xl border-stroke-elements bg-base-tint border p-[2.2rem] md:p-[3rem] 2xl:p-[3.6rem]">
          {loading ? (
            <GithubSkeleton />
          ) : error || !data ? (
            <div className="py-[4rem] text-center">
              <p className="text-t-medium text-[1.6rem]">
                Live GitHub activity is temporarily unavailable.
              </p>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="slide-right rounded-pf-m border-stroke-controls text-t-bright mt-[1.8rem] inline-flex h-[4.4rem] items-center gap-[0.8rem] border px-[2rem] font-sans text-[1.5rem] font-bold"
              >
                <span>View GitHub Profile</span>
                <span className="btn-icon-slide">
                  <ArrowRight
                    className="h-[1.6rem] w-[1.6rem]"
                    weight="bold"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          ) : (
            <>
              {/* Contribution Heatmap */}
              <div className="overflow-x-auto pb-[0.6rem]">
                <div
                  ref={heatmapRef}
                  className="relative min-w-[68rem]"
                  onMouseLeave={() => setTooltip(null)}
                >
                  {/* Floating Tooltip */}
                  {tooltip && (
                    <div
                      className="rounded-pf-s border-stroke-elements bg-base-opp text-t-opp-bright pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full border px-[1.4rem] py-[0.75rem] font-sans text-[1.45rem] leading-none font-bold whitespace-nowrap shadow-lg"
                      style={{ left: tooltip.x, top: tooltip.y }}
                      role="tooltip"
                    >
                      {tooltip.day.count === 0
                        ? "No contributions"
                        : `${tooltip.day.count} ${
                            tooltip.day.count === 1
                              ? "contribution"
                              : "contributions"
                          }`}{" "}
                      on {formatContributionDate(tooltip.day.date)}
                    </div>
                  )}

                  {/* Month Labels */}
                  <div className="mb-[1rem] flex items-center">
                    <div className="w-[4.6rem] shrink-0" aria-hidden="true" />
                    <div
                      className="grid flex-1 gap-[0.35rem]"
                      style={{
                        gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {weeks.map((_, weekIdx) => {
                        const month = monthLabels.find(
                          (m) => m.weekIndex === weekIdx
                        );
                        return (
                          <div
                            key={weekIdx}
                            className="text-t-muted relative h-[1.8rem] font-sans text-[1.4rem] leading-none font-medium"
                          >
                            {month && (
                              <span className="absolute left-0 whitespace-nowrap">
                                {month.label}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Weekday Labels + Grid */}
                  <div className="flex items-stretch">
                    <div
                      className="text-t-muted grid w-[4.6rem] shrink-0 grid-rows-7 gap-[0.35rem] pr-[1rem] font-sans text-[1.4rem] leading-none font-medium"
                      aria-hidden="true"
                    >
                      <span />
                      <span className="flex items-center">Mon</span>
                      <span />
                      <span className="flex items-center">Wed</span>
                      <span />
                      <span className="flex items-center">Fri</span>
                      <span />
                    </div>

                    <div
                      className="grid flex-1 gap-[0.35rem]"
                      style={{
                        gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {weeks.map((week, weekIdx) => (
                        <div
                          key={weekIdx}
                          className="grid grid-rows-7 gap-[0.35rem]"
                        >
                          {week.map((day, dayIdx) =>
                            day ? (
                              <button
                                key={day.date}
                                type="button"
                                className={`aspect-square w-full cursor-pointer rounded-[0.3rem] p-0 transition-transform duration-150 focus:scale-125 focus:outline-none fine-hover:hover:scale-125 ${LEVEL_CLASSES[day.level]}`}
                                onMouseEnter={(e) =>
                                  handleCellEnter(e.currentTarget, day)
                                }
                                onFocus={(e) =>
                                  handleCellEnter(e.currentTarget, day)
                                }
                                onBlur={() => setTooltip(null)}
                                aria-label={`${day.count} contributions on ${formatContributionDate(day.date)}`}
                              />
                            ) : (
                              <span
                                key={`pad-${weekIdx}-${dayIdx}`}
                                className="aspect-square w-full"
                                aria-hidden="true"
                              />
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sync Metadata + Legend */}
              <div className="mt-[1.8rem] flex flex-wrap items-center justify-between gap-[1.2rem]">
                <p className="text-t-muted inline-flex items-center gap-[0.8rem] font-sans text-[1.6rem] leading-[1.4] font-normal">
                  <Info
                    className="h-[1.8rem] w-[1.8rem] shrink-0"
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span>
                    Updated via live GitHub sync (@{data.username} &middot;{" "}
                    <strong className="text-t-bright font-bold">
                      {data.totalContributions.toLocaleString()}
                    </strong>{" "}
                    contributions in the last year)
                  </span>
                </p>

                <div
                  className="text-t-muted inline-flex items-center gap-[0.55rem] font-sans text-[1.5rem] leading-none font-medium"
                  aria-hidden="true"
                >
                  <span className="mr-[0.3rem]">Less</span>
                  {([0, 1, 2, 3, 4] as const).map((level) => (
                    <span
                      key={level}
                      className={`h-[1.4rem] w-[1.4rem] rounded-[0.3rem] ${LEVEL_CLASSES[level]}`}
                    />
                  ))}
                  <span className="ml-[0.3rem]">More</span>
                </div>
              </div>

              {/* Pinned Repositories */}
              {data.pinnedRepos.length > 0 && (
                <div className="border-stroke-elements mt-[3rem] border-t pt-[2.8rem]">
                  <div className="flex flex-wrap items-center justify-between gap-[1rem]">
                    <span className="text-t-muted font-sans text-[1.55rem] leading-none font-bold tracking-[0.08rem] uppercase">
                      Pinned Repositories
                    </span>
                    <a
                      href={`${GITHUB_PROFILE_URL}?tab=repositories`}
                      target="_blank"
                      rel="noreferrer"
                      className="slide-right text-t-bright inline-flex items-center gap-[0.7rem] font-sans text-[1.6rem] leading-none font-bold tracking-[0.06rem] uppercase"
                    >
                      <span>View all on GitHub</span>
                      <span className="btn-icon-slide">
                        <ArrowRight
                          className="h-[1.8rem] w-[1.8rem]"
                          weight="bold"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </div>

                  <div className="3xl:grid-cols-3 mt-[2rem] grid grid-cols-1 gap-[1.6rem] md:grid-cols-2">
                    {data.pinnedRepos.map((repo) => (
                      <a
                        key={repo.name}
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-pf-m border-stroke-elements bg-base fine-hover:xl:hover:border-stroke-controls flex h-full flex-col justify-between border p-[2.2rem] no-underline transition-colors duration-300"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-[1rem]">
                            <div className="flex min-w-0 items-center gap-[0.9rem]">
                              <FolderSimple
                                className="text-t-secondary h-[2.2rem] w-[2.2rem] shrink-0"
                                weight="bold"
                                aria-hidden="true"
                              />
                              <span className="text-t-bright truncate font-sans text-[2.1rem] leading-[1.2] font-bold">
                                {repo.name}
                              </span>
                            </div>
                            <span className="rounded-pf-s border-stroke-elements bg-base-tint text-t-muted shrink-0 border px-[1.1rem] py-[0.45rem] font-sans text-[1.35rem] leading-none font-bold">
                              {repo.visibility}
                            </span>
                          </div>

                          <p className="text-t-medium mt-[1.4rem] line-clamp-3 font-sans text-[1.75rem] leading-[1.5] font-normal">
                            {repo.description}
                          </p>
                        </div>

                        <div className="text-t-muted mt-[2rem] flex items-center justify-between gap-[1rem] font-sans text-[1.6rem] leading-none font-medium">
                          <span className="inline-flex min-w-0 items-center gap-[0.75rem]">
                            <span
                              className="h-[1.1rem] w-[1.1rem] shrink-0 rounded-full"
                              style={{ backgroundColor: repo.languageColor }}
                              aria-hidden="true"
                            />
                            <span className="truncate">
                              {repo.language ?? "Code"}
                            </span>
                          </span>

                          <div className="inline-flex shrink-0 items-center gap-[1.3rem] [font-variant-numeric:lining-nums]">
                            <span className="inline-flex items-center gap-[0.45rem]">
                              <Star
                                className="h-[1.75rem] w-[1.75rem]"
                                weight="bold"
                                aria-hidden="true"
                              />
                              {repo.stars}
                            </span>
                            <span className="inline-flex items-center gap-[0.45rem]">
                              <GitFork
                                className="h-[1.75rem] w-[1.75rem]"
                                weight="bold"
                                aria-hidden="true"
                              />
                              {repo.forks}
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </AnimateInUp>
    </div>
  );
}
