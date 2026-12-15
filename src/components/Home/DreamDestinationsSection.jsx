'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
// import destinationsData from '@/data/destinationsData';
import DestinationCard2 from '../Destinations/DestinationCard';
import { IMAGEKIT_URL } from '@/utils/constants';


function toSlug(text) {
  return text
    .toString()                // ensure string
    .toLowerCase()             // convert to lowercase
    .trim()                    // remove leading/trailing spaces
    .replace(/['"]/g, "")      // remove quotes
    .replace(/[^a-z0-9]+/g, "-") // replace non-alphanumeric with -
    .replace(/^-+|-+$/g, "");  // remove leading/trailing -
}


export default function DreamDestinationsSection({ data }) {
  return (
    <section className="py-3 px-12 bg-gray-100" id="destinations-section">
      <h2 className="text-3xl font-bold text-center mb-5" data-aos="fade-right">Dream Destinations</h2>
      <p className='m-auto mb-5 text-center max-w-5xl'>Book cheap flights to Dubai, Maldives, Bangkok, Bali, Singapore, Hong Kong, Delhi and Shanghai. Compare airfare and find affordable flights to Asia, the Middle East and beyond.</p>
      <Swiper
        spaceBetween={12}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          1024: { slidesPerView: 2 },
          1280: { slidesPerView: 3 },
        }}
        className="px-2 "
        modules={[Autoplay]} // <-- add this
        autoplay={{
          delay: 2000,     // 2 seconds
          disableOnInteraction: true, // Keep autoplay after user scrolls
        }}
      >
        {data?.map((dest, idx) => (
          <SwiperSlide key={idx}>
            <DestinationCard {...dest} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
function DestinationCard({
  destination_name = "Maldives",
  price = "995",
  description = "Indulge in an experience of a lifetime at Maldives, an incredible cluster of islands where thrives beauty beyond the ordinary.",
  featured_image = `/maldives.webp?updatedAt=1751790271139`
}) {
  return (
    <DestinationCard2
      name={destination_name}
      price={price}
      description={description}
      image={`${IMAGEKIT_URL}${featured_image}`}
      href={`/destination/${toSlug(destination_name)}/`}
    />
  );
}
