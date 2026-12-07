import { useState } from "react";
import {
  MenuSelectionProvider,
  useMenuSelection,
} from "./context/MenuSelectionContext.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ThaliSection from "./components/ThaliSection.jsx";
import DishMarquee from "./components/DishMarquee.jsx";
import Specialties from "./components/Specialties.jsx";
import MenuBuilder from "./components/MenuBuilder.jsx";
import EventGallery from "./components/EventGallery.jsx";
import Founder from "./components/Founder.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import FloatingBottomBar from "./components/FloatingBottomBar.jsx";
import FloatingWhatsApp from "./components/FloatingWhatsApp.jsx";
import QuoteDrawer from "./components/QuoteDrawer.jsx";
import PageLoader from "./components/PageLoader.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";

function Site() {
  const { totalCount } = useMenuSelection();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <div className="min-h-screen bg-ivory">
      <PageLoader />
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-brand-dark"
      >
        Skip to content
      </a>
      <Header onOpenDrawer={openDrawer} count={totalCount} />
      <main
        id="main"
        tabIndex={-1}
        style={
          totalCount > 0
            ? { paddingBottom: "calc(6rem + env(safe-area-inset-bottom))" }
            : undefined
        }
      >
        <Hero />
        <ThaliSection />
        <DishMarquee />
        <Specialties />
        <MenuBuilder onOpenDrawer={openDrawer} />
        <EventGallery />
        <Founder />
        <Contact />
      </main>
      <Footer />
      <FloatingBottomBar onOpenDrawer={openDrawer} />
      <FloatingWhatsApp />
      <QuoteDrawer open={drawerOpen} onClose={closeDrawer} />
    </div>
  );
}

export default function App() {
  return (
    <MenuSelectionProvider>
      <Site />
    </MenuSelectionProvider>
  );
}
