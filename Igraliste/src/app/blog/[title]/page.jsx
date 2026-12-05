import Link from "next/link";
import Layout from "../../../components/Layout/Layout.jsx";
import PreFooterCta from "../../../components/PreFooterCta/PreFooterCta.jsx";
import blogData from "../../../data/blogData.jsx";

function findBlog(param) {
  const decoded = decodeURIComponent(param);
  return blogData.find(
    (item) => item.slug === decoded || item.title === decoded
  );
}

export async function generateStaticParams() {
  return blogData.map((blog) => ({
    title: blog.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { title } = await params;
  const blog = findBlog(title);

  return {
    title: blog ? blog.title : "Blog",
    description: blog?.excerpt || "Blog dečije igraonice Igralište Novi Sad.",
  };
}

export default async function BlogPostPage({ params }) {
  const { title } = await params;
  const blog = findBlog(title);

  if (!blog) {
    return (
      <Layout footerWaveBg="#FFFFFF">
        <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
          <h1 className="font-display text-2xl font-extrabold text-ink">
            Tekst nije pronađen
          </h1>
          <Link
            href="/blog"
            className="inline-block px-6 py-3 rounded-full bg-berry-500 text-white font-bold text-sm"
          >
            ← Nazad na blog
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout footerWaveBg="#F4FAE8">
      <article className="py-12 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-berry-500 hover:text-berry-600 mb-6"
          >
            ← Nazad na sve tekstove
          </Link>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink leading-tight mb-6">
            {blog.title}
          </h1>

          <div className="rounded-3xl overflow-hidden shadow-sm border border-gray-100 mb-8">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-auto object-cover"
            />
          </div>

          <div
            className="blog-content text-base sm:text-[17px] text-ink-muted"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </div>
      </article>
      <PreFooterCta />
    </Layout>
  );
}
