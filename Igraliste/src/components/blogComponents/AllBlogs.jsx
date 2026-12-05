import Link from "next/link";
import blogData from "../../data/blogData.jsx";

function AllBlogs() {
  const otherBlogs = [...blogData].sort((a, b) => b.id - a.id).slice(1);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-8">
          <p className="text-tealbrand-600 text-xs font-extrabold uppercase tracking-[0.22em]">
            ARHIVA TEKSTOVA
          </p>
          <h2 className="font-display text-2xl font-extrabold text-ink">
            Ostali tekstovi
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherBlogs.map((blog) => (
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

export default AllBlogs;
