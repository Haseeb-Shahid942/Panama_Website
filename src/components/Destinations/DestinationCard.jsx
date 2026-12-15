import Link from 'next/link';

// Shared card used by the homepage slider and the Destinations page so both
// keep exactly the same look (image background, gradient overlay, hover text).
export default function DestinationCard({
  name,
  price,
  description,
  image,
  href,
}) {
  return (
    <Link href={href} target="_top">
      <div
        className="relative rounded-md bg-black/50 overflow-hidden shadow-lg h-[310px] md:h-[370px] group transition-all duration-500"
        style={
          image
            ? {
                backgroundImage: `url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : // No photo on file for this destination — fall back to the brand
              // gradient instead of a blank card
              { background: 'linear-gradient(160deg, #035E88 0%, #493686 100%)' }
        }
      >
        <div
          className="
            absolute inset-0 z-0
            transition-all duration-1200
            group-hover:bg-gradient-to-b group-hover:from-black/80 group-hover:via-black/50 group-hover:to-transparent
            group-hover:opacity-90 opacity-70
            pointer-events-none
          "
        />

        <div className="absolute top-[20%] flex flex-col justify-end items-center text-center z-10 px-6 pb-5 md:pb-10 pt-4 md:pt-8">
          <div className="w-full max-w-md mx-auto flex flex-col items-center gap-2">
            <h3 className="text-3xl font-bold text-white drop-shadow-lg bg-black/10 transition-all duration-500 group-hover:-translate-y-2 px-2">
              {name}
            </h3>

            {price ? (
              <span className="text-lg text-white font-medium transition-all duration-500 mb-2
                opacity-0 group-hover:opacity-100 group-hover:translate-y-0 -translate-y-3">
                From £{price}*pp
              </span>
            ) : null}

            <p className="text-white text-[15px] leading-snug px-2 py-1
              opacity-0 group-hover:opacity-100 group-hover:translate-y-0 -translate-y-2
              transition-all duration-500 mb-2">
              {description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
