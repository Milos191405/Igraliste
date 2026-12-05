import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import MobileBottomBar from "../MobileBottomBar/MobileBottomBar";

function Layout({ children, footerWaveBg = "#F4FAE8" }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer topWaveBg={footerWaveBg} />
      <MobileBottomBar />
    </div>
  );
}

export default Layout;
