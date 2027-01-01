import { Outlet } from "react-router-dom";
import OfferBar from "../components/OfferBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";


const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <OfferBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default MainLayout;
