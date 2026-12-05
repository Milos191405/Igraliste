import PropTypes from "prop-types";
import Link from "next/link";

const accentBars = [
  "border-t-berry-500",
  "border-t-tealbrand-500",
  "border-t-limebrand-500",
  "border-t-sunny-500",
];

function ImageGallery({
  eyebrow = "",
  title = "",
  subtitle = "",
  images,
  className = "bg-white",
}) {
  return (
    <section className={`py-14 sm:py-20 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || subtitle) && (
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            {eyebrow && (
              <p className="text-berry-500 text-sm font-extrabold uppercase tracking-[0.18em]">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-ink-muted text-base sm:text-lg leading-7">
                {subtitle}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {images.map((image, index) => {
            const imgSrc =
              typeof image.src === "string" ? image.src : image.src?.src;
            const topAccent = accentBars[index % accentBars.length];

            const cardContent = (
              <div
                className={`group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 border-t-4 ${topAccent} transition-all duration-300 hover:-translate-y-1 h-full flex flex-col`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-gray-50">
                  <img
                    src={imgSrc}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3 sm:p-5 flex items-center justify-between gap-1.5 sm:gap-2 bg-white">
                  <span className="font-display font-extrabold text-ink text-sm sm:text-base leading-snug group-hover:text-berry-500 transition-colors">
                    {image.caption}
                  </span>
                  {image.link && (
                    <span className="text-berry-500 text-xs sm:text-sm font-extrabold shrink-0">
                      →
                    </span>
                  )}
                </div>
              </div>
            );

            return image.link ? (
              <Link key={index} href={image.link} className="block h-full">
                {cardContent}
              </Link>
            ) : (
              <div key={index} className="h-full">
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

ImageGallery.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  images: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired,
      alt: PropTypes.string.isRequired,
      caption: PropTypes.string.isRequired,
      link: PropTypes.string,
    })
  ).isRequired,
  className: PropTypes.string,
};

export default ImageGallery;
