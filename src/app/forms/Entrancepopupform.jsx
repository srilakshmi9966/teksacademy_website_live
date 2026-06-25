"use client";
import { useState, useEffect } from "react";
import Carrer from "../Carrer";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";
import DriveThumbnail from '../../assets/DriveThumbnail.png'

const letstalk =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/image.png";

export default function Popup() {
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [isCarrerOpen, setIsCarrerOpen] = useState(false);
  const [isLetstalkOpen, setIsLetstalkOpen] = useState(false);
  const [letstalkTriggered, setLetstalkTriggered] = useState(false); // ✅ ensure only once

  // 🎥 Show video popup after 1s
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowVideoPopup(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // 🔒 Block scroll when video popup is open
  useEffect(() => {
    document.body.style.overflow = showVideoPopup ? "hidden" : "auto";
  }, [showVideoPopup]);

  // 🖱️ Handle scroll trigger for Letstalk after 4 scrolls
  useEffect(() => {
    const handleScroll = () => {
      if (letstalkTriggered) return; // ✅ don't trigger again
      const scrolled = window.scrollY;
      const screenHeight = window.innerHeight;
      const sectionsScrolled = Math.floor(scrolled / screenHeight);

      if (sectionsScrolled >= 4) {
        setIsLetstalkOpen(true);
        setLetstalkTriggered(true); // ✅ mark as triggered
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [letstalkTriggered]);

  return (
    <>
      {/* 🎥 Video Popup */}
      {showVideoPopup && (
        <div className="fixed top-0 h-screen inset-0 flex items-center justify-center bg-black/70 z-[9999]"
        onClick={() => setShowVideoPopup(false)} 
        >
          <div className="relative bg-white p-4 rounded-xl w-[90%] max-w-2xl text-center"
           onClick={(e) => e.stopPropagation()}>
            {/* ❌ Close button */}
            <button
              onClick={() => setShowVideoPopup(false)}
              className="absolute top-0 right-1 text-gray-600 hover:text-red-600 text-2xl font-bold"
            >
              ×
            </button>
        
           <video
                                 className="rounded-lg p-2 w-full h-[472px] object-cover"
                                 controls
                                 autoPlay
                                 muted
                                 poster={DriveThumbnail.src}
                                 // ✅ use .src here
                               >
                                 <source className="w-[579px] h-[472px]" src="https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/videossection/glimpse_video_for_website.mp4" type="video/mp4" />
                                 Your browser does not support the video tag.
                               </video>

            <div className="mt-3 font-semibold">
              Exclusive job mela for teksacademy students
            </div>

            <button
              onClick={() => {
                setIsCarrerOpen(true);
                setShowVideoPopup(false);
              }}
              className="mt-4 px-4 py-2 bg-[#FE543D] text-white rounded-lg "
            >
              Enroll with Teks academy
            </button>
          </div>
        </div>
      )}

      {/* 📝 Career Form */}
      <Carrer
        isOpen={isCarrerOpen}
        onClose={() => setIsCarrerOpen(false)}
      />

      {/* 💬 Let’s Talk Popup */}
      {isLetstalkOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full relative p-6">
            {/* Close Button */}
            <button
              onClick={() => setIsLetstalkOpen(false)} // ✅ closes permanently
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            >
              <FaTimes className="h-5 w-5" />
            </button>

            {/* Modal Content */}
            <h3 className="text-lg font-semibold mb-4">
              Just One Click To Call
            </h3>
            <div className="flex flex-col items-center">
              <Image
                src={letstalk}
                alt="Call illustration"
                width={300}
                height={300}
                className="h-80 object-cover mb-6"
              />

              <span className="text-sm text-blue-600 font-medium mb-2">
                Toll Free
              </span>
              <a
                href="tel:18003099909"
                className="bg-[#002b80] text-white px-6 py-3 rounded-full font-semibold text-lg shadow hover:bg-blue-700 transition"
              >
                1800-120-4748
              </a>

              <p className=" font-medium mt-4 text-center">
                Get started today—Teksacademy is here to guide you
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
