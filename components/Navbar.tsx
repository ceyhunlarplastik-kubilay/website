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
    </>
  );
}
