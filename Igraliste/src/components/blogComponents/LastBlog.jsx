import Link from "next/link";
import blogData from "../../data/blogData.jsx";
import PropTypes from "prop-types";

function LastBlog({ title = "Najnoviji tekst", className = "" }) {
  const latest = [...blogData].sort((a, b) => b.id - a.id)[0];

  if (!latest) return null;

  return (
    <section className={`py-14 bg-white ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-8">
          <p className="text-berry-500 text-xs font-extrabold uppercase tracking-[0.22em]">
            IZDVOJENO
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
            {title}
          </h2>
        </div>

        <Link
          href={`/blog/${latest.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition-all"
        >
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto overflow-hidden bg-tealbrand-50">
            <img
              src={latest.image}
              alt={latest.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center gap-4">
            <p className="text-tealbrand-600 text-xs font-extrabold uppercase tracking-[0.22em]">
              NAJNOVIJE SA BLOGA
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink group-hover:text-berry-500 transition-colors">
              {latest.title}
            </h3>
            {latest.excerpt && (
              <p className="text-ink-muted text-base leading-relaxed">
                {latest.excerpt}
              </p>
            )}
            <span className="inline-flex items-center gap-1 text-berry-500 font-bold text-base pt-2">
              Pročitaj tekst →
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

LastBlog.propTypes = {
  title: PropTypes.string,
  className: PropTypes.string,
};

export default LastBlog;
