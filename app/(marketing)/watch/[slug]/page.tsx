// app/(marketing)/watch/[slug]/page.tsx
//
// Public video landing page. Videos were hosted via Payload CMS which
// has been removed. This route now returns 404 for all requests.

import { notFound } from "next/navigation";

export const revalidate = 3600;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata(): Promise<{ title: string }> {
  return { title: "Video Not Found" };
}

export default function WatchPage() {
  notFound();
}
