import DestinationCard from '../../components/Destinations/DestinationCard'
import NewsletterSection from '../../components/Home/NewsletterSection'
import { countriesSeoData } from '../../data/countriesSeoData'
import { IMAGEKIT_URL } from '../../utils/constants'
import { getCachedData, setCachedData } from '../../utils/cache'

export const metadata = {
  title: 'Popular Flight Destinations | Panama Travel UK',
  description:
    'Explore our most popular flight destinations — Dubai, Maldives, Bangkok, Bali, Singapore, Hong Kong, Delhi and many more. Compare fares and book cheap flights with Panama Travel.',
  alternates: {
    canonical: 'https://www.panamatravel.co.uk/destinations/',
  },
  openGraph: {
    title: 'Popular Flight Destinations | Panama Travel UK',
    description:
      'Explore our most popular flight destinations and book cheap flights worldwide with Panama Travel, trusted since 1984.',
    url: 'https://www.panamatravel.co.uk/destinations/',
    siteName: 'Panama Travel',
    type: 'website',
  },
}

function toSlug(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Same source the homepage uses, so the featured cards carry the same
// images and prices as the "Dream Destinations" slider.
async function getDreamDestinations() {
  const CACHE_KEY = 'homepage_data'
  const ONE_DAY = 24 * 60 * 60 * 1000

  const cachedData = getCachedData(CACHE_KEY, ONE_DAY)
  if (cachedData) return cachedData?.data?.dream_destinations || []

  try {
    const res = await fetch('https://admin.panamatravel.co.uk/api/homepage', {
      next: { revalidate: 86400 },
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    })

    if (!res.ok) {
      console.warn(`API returned ${res.status}: ${res.statusText}`)
      return []
    }

    const data = await res.json()
    setCachedData(CACHE_KEY, data)
    return data?.data?.dream_destinations || []
  } catch (error) {
    console.error('Error fetching destinations data:', error)
    return []
  }
}

export default async function DestinationsPage() {
  const dreamDestinations = await getDreamDestinations()

  const featured = (dreamDestinations || []).map((dest) => ({
    name: dest?.destination_name,
    price: dest?.price,
    description: dest?.description,
    image: `${IMAGEKIT_URL}${dest?.featured_image}`,
    href: `/destination/${toSlug(dest?.destination_name || '')}/`,
  }))

  const featuredSlugs = new Set(
    featured.map((dest) => toSlug(dest.name || ''))
  )

  const allDestinations = Object.entries(countriesSeoData)
    .filter(([slug]) => !featuredSlugs.has(slug))
    .map(([slug, country]) => ({
      name: country.name,
      description: country.description,
      image: country.images?.[0],
      href: `/destination/${slug}/`,
    }))
    .sort((a, b) => a.name.localeCompare(b.name))

  return (
    <main className="bg-gray-100">
      {/* Page heading */}
      <section className="pt-36 pb-8 px-6 text-center bg-gray-100">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
          Dream Destinations
        </h1>
        <p className="m-auto text-center max-w-5xl text-muted">
          Book cheap flights to Dubai, Maldives, Bangkok, Bali, Singapore, Hong
          Kong, Delhi and Shanghai. Compare airfare and find affordable flights
          to Asia, the Middle East, Africa and beyond.
        </p>
      </section>

      {/* Featured destinations (same data as the homepage slider) */}
      {featured.length > 0 && (
        <section className="px-6 md:px-12 pb-10 bg-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 max-w-7xl mx-auto">
            {featured.map((dest, idx) => (
              <DestinationCard key={`featured-${idx}`} {...dest} />
            ))}
          </div>
        </section>
      )}

      {/* Every destination we fly to */}
      {allDestinations.length > 0 && (
        <section className="px-6 md:px-12 pb-16 bg-gray-100">
          <h2 className="text-3xl font-bold text-center text-primary mb-6">
            Explore More Destinations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 max-w-7xl mx-auto">
            {allDestinations.map((dest, idx) => (
              <DestinationCard key={`all-${idx}`} {...dest} />
            ))}
          </div>
        </section>
      )}

      <NewsletterSection />
    </main>
  )
}
