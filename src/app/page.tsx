import { HomeClient } from '@/components/HomeClient';
import { fetchBlogPosts, fetchPortfolioOverview } from '@/lib/api';

export const revalidate = 60;

export default async function HomePage() {
  const [portfolio, latestPosts] = await Promise.all([
    fetchPortfolioOverview(),
    fetchBlogPosts({ limit: 4 })
  ]);

  const { profile, featuredProjects, skills } = portfolio;

  return (
    <HomeClient
      profile={profile}
      featuredProjects={featuredProjects}
      skills={skills}
      latestPosts={latestPosts.items}
    />
  );
}
