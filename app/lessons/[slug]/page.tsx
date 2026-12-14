import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonView } from "@/components/LessonView";
import { lessonBySlug } from "@/curriculum";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const lesson = lessonBySlug(slug);
  return {
    title: lesson?.title ?? "Lesson",
    description: lesson?.summary,
  };
}

export default async function LessonPage({ params }: PageProps) {
  const { slug } = await params;
  const lesson = lessonBySlug(slug);
  if (!lesson) {
    notFound();
  }
  return <LessonView lesson={lesson} />;
}
