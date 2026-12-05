import Link from "next/link";
import blogData from "../../data/blogData.jsx";
import PropTypes from "prop-types";

function BlogPostHome({ title = "Sa našeg bloga", className = "" }) {
  const lastThreeBlogs = [...blogData].sort((a, b) => b.id - a.id).slice(0, 3);

  return (
    <section className={`py-14 sm:py-20 bg-white ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5">
            <p className="text-tealbrand-600 text-sm font-extrabold uppercase tracking-[0.18em]">
              BLOG ZA RODITELJE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
              {title}
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-berry-500 hover:text-berry-600 font-bold text-sm sm:text-base inline-flex items-center gap-1"
          >
            Svi tekstovi <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {lastThreeBlogs.map((blog) => (
            <Link
              key={blog.id}
              href={`/blog/${blog.slug}`}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-tealbrand-50">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-display font-extrabold text-ink text-lg group-hover:text-berry-500 transition-colors leading-snug">
                    {blog.title}
                  </h3>
                  {blog.excerpt && (
                    <p className="mt-2 text-sm text-ink-muted line-clamp-2 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  )}
                </div>
                <span className="text-sm font-bold text-tealbrand-600 group-hover:text-berry-500 transition-colors">
                  Pročitaj više →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

BlogPostHome.propTypes = {
  title: PropTypes.string,
  className: PropTypes.string,
};

export default BlogPostHome;
