const GITHUB_LOGIN = 'jaaydenh';

const QUERY = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              weekday
              contributionCount
            }
          }
        }
      }
    }
  }
`;

export interface ContributionDay {
  date: string;
  weekday: number;
  contributionCount: number;
}

export interface ContributionCalendar {
  totalContributions: number;
  weeks: { contributionDays: ContributionDay[] }[];
}

/**
 * Fetches the last year of contributions, refreshed at most once an hour.
 * Returns null when unavailable so the page still renders without the graph.
 */
export async function getContributions(): Promise<ContributionCalendar | null> {
  // GitHub's GraphQL API rejects unauthenticated requests.
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.warn('GITHUB_TOKEN is not set; hiding the contribution graph.');
    return null;
  }

  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { login: GITHUB_LOGIN },
      }),
      next: { revalidate: 3600 },
    });
    if (!response.ok) {
      throw new Error(`GitHub responded with ${response.status}`);
    }

    const { data, errors } = await response.json();
    const calendar = data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) {
      throw new Error(errors?.[0]?.message ?? 'No contribution data returned');
    }
    return calendar;
  } catch (error) {
    console.error('Could not load GitHub contributions:', error);
    return null;
  }
}
