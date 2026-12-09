import type { MetadataRoute } from "next";
import { ALL_LESSONS, COURSE_LIST } from "@/data/courses";

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://toefl-ielts-prep.vercel.app");
  const routes = [
    "",
    "/dashboard",
    "/courses",
    "/mock",
    "/practice",
    "/vocab",
    "/grammar",
    "/planner",
    "/analytics",
    "/studio",
    "/placement",
    "/settings",
  ];
  return [
    ...routes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...COURSE_LIST.map((course) => ({
      url: `${base}/courses/${course.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...ALL_LESSONS.map(({ lesson }) => ({
      url: `${base}/lesson/${lesson.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
