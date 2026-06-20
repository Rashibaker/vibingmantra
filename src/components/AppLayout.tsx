import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnnouncementBar } from "./AnnouncementBar";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { useCart } from "../context/CartContext";

export const AppLayout: React.FC = () => {
  const { pathname } = useLocation();
  const { toastMessage } = useCart();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-ivory text-cacao antialiased selection:bg-rose-gold/20 selection:text-cacao">
      {/* Dynamic Floating Toast System */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className="rounded-full bg-cacao text-ivory px-6 py-3 shadow-[0_10px_30px_rgba(40,30,20,0.25)] border border-white/10 flex items-center gap-3 text-sm font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-rose-gold animate-ping" />
            {toastMessage}
          </div>
        </div>
      )}

      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Navbar */}
      <Navbar />

      {/* Main Content Area with Outlet */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
