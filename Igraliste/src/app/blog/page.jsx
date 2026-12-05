import Layout from "../../components/Layout/Layout.jsx";
import LastBlog from "../../components/blogComponents/LastBlog.jsx";
import AllBlogs from "../../components/blogComponents/AllBlogs.jsx";
import PreFooterCta from "../../components/PreFooterCta/PreFooterCta.jsx";
import { WaveTop } from "../../components/WaveDivider/WaveDivider.jsx";

export const metadata = {
  title: "Blog za najmlađe",
  description:
    "Korisni tekstovi za roditelje o igri, samostalnosti, radoznalosti i razvoju mališana — blog igraonice Igralište Novi Sad.",
};

export default function BlogPage() {
  return (
    <Layout footerWaveBg="#F4FAE8">
      <section className="bg-tealbrand-50 pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-tealbrand-600 text-xs font-extrabold uppercase tracking-[0.22em]">
            BLOG ZA RODITELJE
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            Blog za najmlađe
          </h1>
          <p className="text-ink-muted text-base sm:text-lg max-w-2xl mx-auto">
            Saveti, ideje za igru i priče iz naše igraonice o odrastanju,
            kreativnosti i druženju mališana.
          </p>
        </div>
      </section>
      <WaveTop fill="#FFFFFF" bg="#ECFAF8" />

      <LastBlog title="Naš najnoviji tekst" />
      <AllBlogs />
      <PreFooterCta />
    </Layout>
  );
}
