import type { Metadata } from 'next'
import { getAllPagesPath } from '@/lib/all-pages'
import { buildPageMetadata } from '@/lib/page-seo'
import Link from 'next/link'

export const metadata: Metadata = buildPageMetadata({
  title: 'All Pages | JaeTravel Expeditions',
  description: 'Browse the complete directory of JaeTravel Expeditions pages — accessible safaris, vehicle hire, tour packages, and destination guides across Kenya, Tanzania, Rwanda, and Uganda.',
  path: '/all-pages',
  image: '/og-image.jpg',
  imageAlt: 'All Pages - JaeTravel Expeditions',
})

export default async function AllPages() {
  const pages = await getAllPagesPath()

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Directory of All Pages</h1>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pages.map((page) => (
          <li key={page.path}>
            <Link href={page.path} className="text-blue-600 hover:text-blue-800 underline">
              {page.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
