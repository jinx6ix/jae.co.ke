import { tours } from '@/lib/tours-data'
import { vehicles } from '@/lib/vehicles-data'
import { budgetTours } from '@/lib/budget-tours-data'
import { destinations } from '@/lib/destinations-data'
import { blogPosts } from '@/lib/blog-data'

export async function getAllPagesPath() {
  const safeTours = Array.isArray(tours) ? tours : [];
  const safeBudget = Array.isArray(budgetTours) ? budgetTours : [];
  const safeVehicles = Array.isArray(vehicles) ? vehicles : [];
  const safeDests = Array.isArray(destinations) ? destinations : [];
  const safeBlog = Array.isArray(blogPosts) ? blogPosts : [];

  const staticBlogSlugs = safeBlog.map((b) => b.slug);

  const staticPages = [
    { path: '/', title: 'Home' },
    { path: '/tours', title: 'Tours' },
    { path: '/budget-tours', title: 'Budget Tours' },
    { path: '/vehicle-hire', title: 'Vehicle Hire' },
    { path: '/destinations', title: 'Destinations' },
    { path: '/destinations/kenya', title: 'Destinations - Kenya' },
    { path: '/destinations/tanzania', title: 'Destinations - Tanzania' },
    { path: '/destinations/rwanda', title: 'Destinations - Rwanda' },
    { path: '/destinations/uganda', title: 'Destinations - Uganda' },
    { path: '/blog', title: 'Blog' },
    { path: '/about', title: 'About' },
    { path: '/contact', title: 'Contact' },
    { path: '/tour-operators-in-kenya', title: 'Tour Operators in Kenya' },
    { path: '/maasai-mara-great-migration', title: 'Maasai Mara Great Migration' },
    { path: '/wheelchair-accessible-maasai-mara-migration', title: 'Wheelchair Accessible Maasai Mara Migration' },
    { path: '/disability-tours', title: 'Disability Tours' },
    { path: '/gorilla-trekking-tours', title: 'Gorilla Trekking Tours' },
    { path: '/serengeti-safaris', title: 'Serengeti Safaris' },
    { path: '/amboseli-safaris', title: 'Amboseli Safaris' },
    { path: '/ngorongoro-safaris', title: 'Ngorongoro Safaris' },
    { path: '/great-migration-safaris', title: 'Great Migration Safaris' },
    { path: '/kenya-circuit-safaris', title: 'Kenya Circuit Safaris' },
    { path: '/kenya-safari-packages', title: 'Kenya Safari Packages' },
    { path: '/tanzania-circuit-safaris', title: 'Tanzania Circuit Safaris' },
    { path: '/uganda-circuit-safaris', title: 'Uganda Circuit Safaris' },
    { path: '/adventure-trekking', title: 'Adventure Trekking' },
    { path: '/beach-holidays', title: 'Beach Holidays' },
    { path: '/cultural-tours', title: 'Cultural Tours' },
    { path: '/birdwatching-safaris-east-africa', title: 'Birdwatching Safaris East Africa' },
    { path: '/flamingo-safari-tours', title: 'Flamingo Safari Tours' },
    { path: '/big-five', title: 'Big Five' },
    { path: '/short-safaris', title: 'Short Safaris' },
    { path: '/other-services', title: 'Other Services' },
    { path: '/terms', title: 'Terms' },
    { path: '/privacy', title: 'Privacy Policy' },
    { path: '/return-policy', title: 'Return & Cancellation Policy' },
    { path: '/accessible-tourism-research', title: 'Accessible Tourism Research' },
    { path: '/accessible-safari-index', title: 'Accessible Safari Index' },
    { path: '/accessible-safari-methodology', title: 'Accessible Safari Methodology' },
    { path: '/accessible-safari-report-2027', title: 'Kenya Accessible Safari Report 2027' },
    { path: '/accessible-safaris', title: 'Accessible Safaris' },
    { path: '/vehicle-hire/land-cruiser-vs-safari-van', title: 'Toyota Land Cruiser vs Safari Van' },
    { path: '/budget-tours/cheap-masai-mara-packages', title: 'Cheap Masai Mara Safari Packages' },
    { path: '/safari/1-day-amboseli', title: '1-Day Amboseli Safari from Nairobi' },
    { path: '/why-book-nairobi-operator', title: 'Why Book a Nairobi-Based Operator' },
    { path: '/safari/nairobi-lake-bunyonyi-uganda', title: 'Nairobi to Lake Bunyonyi Uganda Safari' },
  ];

  const dynamicEntries = [
    ...safeTours.map((t) => ({ path: `/tours/${t.slug}`, title: t.title || t.slug })),
    ...safeBudget.map((t) => ({ path: `/budget-tours/${t.slug}`, title: t.title || t.slug })),
    ...safeVehicles.map((v) => ({ path: `/vehicle-hire/${v.slug}`, title: v.name || v.slug })),
    ...safeDests.map((d) => ({
      path: `/destinations/${d.country.toLowerCase()}`,
      title: d.country,
    })),
    ...safeBlog.map((b) => ({ path: `/blog/${b.slug}`, title: b.title || b.slug })),
  ];

  const allEntries = [...staticPages, ...dynamicEntries];
  const seen = new Set<string>();
  const unique = allEntries.filter((e) => {
    if (seen.has(e.path)) return false;
    seen.add(e.path);
    return true;
  });

  return unique;
}
