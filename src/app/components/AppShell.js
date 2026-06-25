"use client";
import { useEffect, useState } from "react";
import { usePathname, useParams } from "next/navigation";
import ScrollProgressBar from "@/app/components/ScrollProgressBar";
import PopupForm from "../../app/components/PopupForm";
import Entrancepopupform from "../../app/forms/Entrancepopupform";

import Navbar from "./Navbar";
import Footer from "./Footer";
import Loader from "./Loader";




export default function AppShell({ children }) {
  const [loading, setLoading] = useState(true);
  const [showEntrance, setShowEntrance] = useState(false);

  const pathname = usePathname();
  const { exam, examId } = useParams();

  const isExamPage = pathname.startsWith("/exam/");
  const isExamVerificationPage = pathname === `/exam/${exam}/${examId}`;
  const isRegistrationFormPage = pathname.startsWith("/registrationForm/");
  const hideHeaderFooter = isExamPage || isRegistrationFormPage;
  

  // Loader
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // ✅ Show entrance popup ONLY on home page AND only once
  useEffect(() => {
    if (pathname === "/") {
      const hasSeenPopup = localStorage.getItem("hasSeenEntrancePopup");
      if (!hasSeenPopup) {
        setShowEntrance(true);
        localStorage.setItem("hasSeenEntrancePopup", "true");
      }
    }
  }, [pathname]);

  return loading ? (
    <Loader />
  ) : (
    <div>
      {!hideHeaderFooter && <Navbar />}
      {children}

      {/* Entrance popup only once on homepage */}
      {pathname === "/" && showEntrance && <Entrancepopupform />}

      {!hideHeaderFooter && <Footer />}
    </div>
  );
}
