import { NextResponse } from "next/server";
import type {
  GitHubActivityData,
  GitHubContributionDay,
  GitHubPinnedRepo,
} from "@/types/portfolio";

export const dynamic = "force-dynamic";

const GITHUB_USERNAME = "alzahraramadhani";
const REVALIDATE_SECONDS = 1800;
const FALLBACK_DESCRIPTION = `Open-source repository maintained by @${GITHUB_USERNAME} on GitHub.`;

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Kotlin: "#a97bff",
  Dart: "#00b4ab",
  Python: "#3572a5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  PHP: "#4f5d95",
  Go: "#00add8",
  Rust: "#dea584",
  "C++": "#f34b7d",
  Vue: "#41b883",
};

const CACHE_HEADERS = {
  "Cache-Control": `public, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=3600`,
};

function getLanguageColor(language: string | null | undefined): string {
  if (!language) return "#cec4ef";
  return LANGUAGE_COLORS[language] ?? "#cec4ef";
}

function normalizeLevel(value: unknown): 0 | 1 | 2 | 3 | 4 {
  if (typeof value === "number") {
    if (value <= 0) return 0;
    if (value === 1) return 1;
    if (value === 2) return 2;
    if (value === 3) return 3;
    return 4;
  }
  switch (value) {
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

interface GraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions?: number;
          weeks?: Array<{
            contributionDays?: Array<{
              date: string;
              contributionCount: number;
              contributionLevel: string;
            }>;
          }>;
        };
      };
      pinnedItems?: {
        nodes?: Array<{
          name: string;
          description: string | null;
          url: string;
          stargazerCount: number;
          forkCount: number;
          isPrivate: boolean;
          primaryLanguage: { name: string; color: string | null } | null;
        } | null>;
      };
    };
  };
  errors?: unknown[];
}

async function fetchViaGraphQL(token: string): Promise<GitHubActivityData> {
  const query = `
    query ($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              description
              url
              stargazerCount
              forkCount
              isPrivate
              primaryLanguage {
                name
                color
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "portfolio-v3",
    },
    body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL error: ${response.status}`);
  }

  const payload = (await response.json()) as GraphQLResponse;
  const user = payload.data?.user;
  const calendar = user?.contributionsCollection?.contributionCalendar;
  if (!calendar || payload.errors?.length) {
    throw new Error("GitHub GraphQL returned incomplete data");
  }

  const contributions: GitHubContributionDay[] = [];
  for (const week of calendar.weeks ?? []) {
    for (const day of week.contributionDays ?? []) {
      contributions.push({
        date: day.date,
        count: day.contributionCount,
        level: normalizeLevel(day.contributionLevel),
      });
    }
  }

  const pinnedRepos: GitHubPinnedRepo[] = (user?.pinnedItems?.nodes ?? [])
    .filter((node): node is NonNullable<typeof node> => Boolean(node))
    .slice(0, 6)
    .map((repo) => ({
      name: repo.name,
      description: repo.description?.trim() || FALLBACK_DESCRIPTION,
      url: repo.url,
      language: repo.primaryLanguage?.name ?? null,
      languageColor:
        repo.primaryLanguage?.color ||
        getLanguageColor(repo.primaryLanguage?.name),
      stars: repo.stargazerCount,
      forks: repo.forkCount,
      visibility: repo.isPrivate ? "Private" : "Public",
    }));

  return {
    username: GITHUB_USERNAME,
    totalContributions: calendar.totalContributions ?? 0,
    contributions,
    pinnedRepos,
    syncedAt: new Date().toISOString(),
    source: "graphql",
  };
}

interface ContributionsApiResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

interface RestRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  private: boolean;
}

function parsePinnedRepoNames(html: string): string[] {
  const names: string[] = [];
  const regex = /class="repo"[^>]*>([^<]+)</g;
  let match: RegExpExecArray | null = regex.exec(html);
  while (match !== null) {
    const name = match[1].trim();
    if (name && !names.includes(name)) {
      names.push(name);
    }
    if (names.length >= 6) break;
    match = regex.exec(html);
  }
  return names;
}

async function fetchViaPublicEndpoints(): Promise<GitHubActivityData> {
  const [contribRes, profileRes, reposRes] = await Promise.allSettled([
    fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      {
        headers: { "User-Agent": "portfolio-v3" },
        next: { revalidate: REVALIDATE_SECONDS },
      }
    ),
    fetch(`https://github.com/${GITHUB_USERNAME}`, {
      headers: {
        "User-Agent": "portfolio-v3",
        Accept: "text/html",
      },
      next: { revalidate: REVALIDATE_SECONDS },
    }),
    fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
      {
        headers: {
          "User-Agent": "portfolio-v3",
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: REVALIDATE_SECONDS },
      }
    ),
  ]);

  if (contribRes.status !== "fulfilled" || !contribRes.value.ok) {
    throw new Error("Failed to fetch GitHub contributions");
  }

  const contribJson = (await contribRes.value.json()) as ContributionsApiResponse;
  const contributions: GitHubContributionDay[] = (
    contribJson.contributions ?? []
  ).map((day) => ({
    date: day.date,
    count: day.count,
    level: normalizeLevel(day.level),
  }));

  const totalContributions =
    contribJson.total?.lastYear ??
    contributions.reduce((sum, day) => sum + day.count, 0);

  let pinnedNames: string[] = [];
  if (profileRes.status === "fulfilled" && profileRes.value.ok) {
    const html = await profileRes.value.text();
    pinnedNames = parsePinnedRepoNames(html);
  }

  let restRepos: RestRepo[] = [];
  if (reposRes.status === "fulfilled" && reposRes.value.ok) {
    const parsed = (await reposRes.value.json()) as unknown;
    if (Array.isArray(parsed)) {
      restRepos = parsed as RestRepo[];
    }
  }

  const repoByName = new Map(
    restRepos.map((repo) => [repo.name.toLowerCase(), repo])
  );

  let pinnedRepos: GitHubPinnedRepo[] = [];
  if (pinnedNames.length > 0) {
    pinnedRepos = pinnedNames.slice(0, 6).map((name) => {
      const repo = repoByName.get(name.toLowerCase());
      return {
        name: repo?.name ?? name,
        description: repo?.description?.trim() || FALLBACK_DESCRIPTION,
        url: repo?.html_url ?? `https://github.com/${GITHUB_USERNAME}/${name}`,
        language: repo?.language ?? null,
        languageColor: getLanguageColor(repo?.language),
        stars: repo?.stargazers_count ?? 0,
        forks: repo?.forks_count ?? 0,
        visibility: repo?.private ? "Private" : "Public",
      };
    });
  } else if (restRepos.length > 0) {
    pinnedRepos = restRepos
      .filter((repo) => !repo.fork && repo.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase())
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        description: repo.description?.trim() || FALLBACK_DESCRIPTION,
        url: repo.html_url,
        language: repo.language ?? null,
        languageColor: getLanguageColor(repo.language),
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        visibility: repo.private ? "Private" : "Public",
      }));
  }

  return {
    username: GITHUB_USERNAME,
    totalContributions,
    contributions,
    pinnedRepos,
    syncedAt: new Date().toISOString(),
    source: "public",
  };
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN?.trim();

  if (token) {
    try {
      const data = await fetchViaGraphQL(token);
      return NextResponse.json(data, { headers: CACHE_HEADERS });
    } catch {
      // Fall through gracefully to zero-token public endpoints
    }
  }

  try {
    const data = await fetchViaPublicEndpoints();
    return NextResponse.json(data, { headers: CACHE_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "Unable to load GitHub activity" },
      { status: 502 }
    );
  }
}
