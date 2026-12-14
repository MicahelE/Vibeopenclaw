import { notFound } from "next/navigation";
import { getSkillBySlug, getCategoryBySlug, getAllSkills } from "@/lib/skills";
import { SecurityBadge, Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import type { Metadata } from "next";

export async function generateStaticParams() {
  try {
    const skills = getAllSkills();
    return skills.map((s) => ({ slug: s.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);
  if (!skill) return {};

  return {
    title: `${skill.name} — OpenClaw Skill`,
    description: skill.shortDescription || skill.description.slice(0, 160),
    alternates: {
      canonical: `https://vibeopenclaw.com/skills/${slug}`,
    },
    // ponytail: ~40-word pages flagged as thin content by AdSense; drop this once each skill page has real write-up
    robots: { index: false, follow: true },
    openGraph: {
      title: `${skill.name} — OpenClaw Skill`,
      description: skill.shortDescription || skill.description.slice(0, 160),
    },
  };
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);
  if (!skill) notFound();

  const category = getCategoryBySlug(skill.categorySlug);

  return (
    <article className="mx-auto max-w-4xl px-6 py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Skills", href: "/skills" },
          { label: skill.name, href: `/skills/${slug}` },
        ]}
      />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          {skill.name}
        </h1>
        <SecurityBadge
          rating={skill.securityRating as "safe" | "caution" | "unsafe"}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
        <span>by <strong>{skill.author}</strong></span>
        {category && <Badge variant="category">{category.name}</Badge>}
      </div>

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Description</h2>
          <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300">
            {skill.description}
          </p>
        </section>

        {skill.permissionsRequired && (
          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Permissions Required</h2>
            <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950">
              <p className="text-sm text-amber-800 dark:text-amber-200">{skill.permissionsRequired}</p>
            </div>
          </section>
        )}


        <section className="flex flex-wrap gap-3">
          {skill.githubUrl && (
            <Button href={skill.githubUrl} variant="outline" size="sm">
              View on GitHub
            </Button>
          )}
          {skill.clawhubUrl && (
            <Button href={skill.clawhubUrl} variant="primary" size="sm">
              View on ClawHub
            </Button>
          )}
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: skill.name,
            description: skill.shortDescription || skill.description,
            author: { "@type": "Person", name: skill.author },
            applicationCategory: "DeveloperApplication",
            applicationSubCategory: "AI Agent Skill",
            operatingSystem: "Cross-platform",
            url: `https://vibeopenclaw.com/skills/${slug}`,
            ...(skill.githubUrl && { downloadUrl: skill.githubUrl }),
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          }),
        }}
      />
    </article>
  );
}
