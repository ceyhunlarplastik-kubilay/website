"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { NavigationHeader } from "@/components/navigation/NavigationHeader";
import { MobileMenu } from "@/components/navigation/MobileMenu";

const NavigationGroup = dynamic(
  () =>
    import("@/components/navigation/NavigationGroup").then(
      (m) => m.NavigationGroup
    ),
  { ssr: false }
);

export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down & past threshold
        setIsVisible(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  return (
    <>
      {/* <NavigationHeader isVisible={isVisible} setMobileOpen={setMobileOpen} /> */}
      <NavigationHeader isVisible={isVisible} setMobileOpen={setMobileOpen}>
        <NavigationGroup />
      </NavigationHeader>

      {/* =============================
          iOS SAFARI STYLE MOBILE MENU
          ============================= */}
      <MobileMenu setMobileOpen={setMobileOpen} mobileOpen={mobileOpen} />

      {/* Global CSS Fix for Navigation Menu Positioning */}
      <style jsx global>{`
        /* Dropdown'ların pozisyonunu ayarla */
        .navbar-fixed-positioning [data-radix-navigation-menu-viewport] {
          left: 50% !important;
          transform: translateX(-50%) !important;
          width: var(--radix-navigation-menu-viewport-width);
          transition: width 0.3s ease, height 0.3s ease;
          transform-origin: top center;
        }

        /* Ürünler dropdown'ı için özel genişlik */
        .navbar-fixed-positioning .products-dropdown {
          width: 80vw !important;
          max-width: 1200px !important;
        }

        /* --- iOS Safari Slide Animations --- */
        .menu-item-ios {
          opacity: 0;
          transform: translateX(15px);
          animation: slideInIOS 0.45s ease forwards;
        }

        .menu-subitem-ios {
          opacity: 0;
          transform: translateX(12px);
          animation: slideInIOS 0.35s ease forwards;
        }

        @keyframes slideInIOS {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Stagger effect */
        .menu-item-ios:nth-child(1) {
          animation-delay: 0.05s;
        }
        .menu-item-ios:nth-child(2) {
          animation-delay: 0.1s;
        }
        .menu-item-ios:nth-child(3) {
          animation-delay: 0.15s;
        }
        .menu-item-ios:nth-child(4) {
          animation-delay: 0.2s;
        }
        .menu-item-ios:nth-child(5) {
          animation-delay: 0.25s;
        }
      `}</style>
    </>
  );
}
