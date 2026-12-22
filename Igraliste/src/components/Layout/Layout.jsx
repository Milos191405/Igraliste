import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import MobileBottomBar from "../MobileBottomBar/MobileBottomBar";

function Layout({ children, footerWaveBg = "#F1E7DA", showFooterWave = true }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer topWaveBg={footerWaveBg} showTopWave={showFooterWave} />
      <MobileBottomBar />
    </div>
  );
}

export default Layout;
