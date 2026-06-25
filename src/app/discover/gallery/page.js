"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import WhatsApp from "@/app/components/WhatsApp";
import { MdClose, MdArrowForwardIos, MdArrowBackIosNew } from "react-icons/md";
const Gallerypage = () => {
  const galleryData = [
    {
      id: 51,
      name: "AmeerpetBranch1",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/1.webp",
      alt: "Teks Academy Ameerpet branch image 1",
    },
    {
      id: 52,
      name: "AmeerpetBranch2",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/2.webp",
      alt: "Teks Academy Ameerpet branch image 2",
    },
    {
      id: 53,
      name: "AmeerpetBranch3",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/3.webp",
      alt: "Teks Academy Ameerpet branch image 3",
    },
    {
      id: 54,
      name: "AmeerpetBranch4",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/4.webp",
      alt: "Teks Academy Ameerpet branch image 4",
    },
    {
      id: 55,
      name: "AmeerpetBranch5",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/5.webp",
      alt: "Teks Academy Ameerpet branch image 5",
    },
    {
      id: 56,
      name: "AmeerpetBranch6",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/6.webp",
      alt: "Teks Academy Ameerpet branch image 6",
    },
    {
      id: 57,
      name: "AmeerpetBranch7",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/7.webp",
      alt: "Teks Academy Ameerpet branch image 7",
    },
    {
      id: 58,
      name: "AmeerpetBranch8",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/8.webp",
      alt: "Teks Academy Ameerpet branch image 8",
    },
    {
      id: 59,
      name: "AmeerpetBranch9",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/9.webp",
      alt: "Teks Academy Ameerpet branch image 9",
    },
    {
      id: 60,
      name: "AmeerpetBranch10",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/10.webp",
      alt: "Teks Academy Ameerpet branch image 10",
    },

    {
      id: 1,
      name: "TeksStudents1",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image3.webp",
      alt: "teks academy placement drive",
    },
    {
      id: 2,
      name: "TeksStudents2",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image4.webp",
      alt: "teks academy placement drive intro",
    },
    {
      id: 3,
      name: "TeksStudents3",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image5.webp",
      alt: "teks academy meeting ",
    },
    {
      id: 4,
      name: "TeksStudents4",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image6.webp",
      alt: "teks academy placement drive",
    },
    {
      id: 5,
      name: "TeksStudents5",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image7.webp",
      alt: "teks academy traineers ",
    },
    {
      id: 6,
      name: "TeksStudents6",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image8.webp",
      alt: "teks academy classes",
    },
    {
      id: 7,
      name: "TeksStudents7",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image9.webp",
      alt: "teks academy placement sessions",
    },
    {
      id: 8,
      name: "TeksStudents8",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image10.webp",
      alt: "teks academy teachers day celebrations ",
    },
    {
      id: 9,
      name: "TeksStudents9",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image11.webp",
      alt: "teks academy trainers ",
    },
    {
      id: 10,
      name: "TeksStudents10",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image12.webp",
      alt: "teks academy placement discussion",
    },
    {
      id: 11,
      name: "TeksStudents11",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image1.webp",
      alt: "teks academy memebers",
    },
    {
      id: 12,
      name: "TeksStudents12",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image14.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 13,
      name: "TeksStudents13",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image15.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 14,
      name: "TeksStudents14",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image16.webp",
      alt: "teks academy felicitation",
    },
    {
      id: 15,
      name: "TeksStudents15",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image17.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 16,
      name: "TeksStudents16",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image18.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 17,
      name: "TeksStudents17",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image19.webp",
      alt: "teks students project presentation",
    },
    {
      id: 18,
      name: "TeksStudents18",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image20.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 19,
      name: "TeksStudents19",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image21.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 20,
      name: "TeksStudents20",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image22.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 21,
      name: "TeksStudents21",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image23.webp",
      alt: "teks academy event celebrations",
    },

    {
      id: 61,
      name: "BangloreBranch1",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/1.webp",
      alt: "Teks Academy Bangalore branch image 1",
    },
    {
      id: 62,
      name: "BangloreBranch2",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/2.webp",
      alt: "Teks Academy Bangalore branch image 2",
    },
    {
      id: 63,
      name: "BangloreBranch3",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/3.webp",
      alt: "Teks Academy Bangalore branch image 3",
    },
    {
      id: 64,
      name: "BangloreBranch4",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/4.webp",
      alt: "Teks Academy Bangalore branch image 4",
    },
    {
      id: 65,
      name: "BangloreBranch5",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/5.webp",
      alt: "Teks Academy Bangalore branch image 5",
    },
    {
      id: 66,
      name: "BangloreBranch6",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/6.webp",
      alt: "Teks Academy Bangalore branch image 6",
    },
    {
      id: 67,
      name: "BangloreBranch7",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/7.webp",
      alt: "Teks Academy Bangalore branch image 7",
    },
  
  {
    id: 68,
    name: "DilshuknagarBranch1",
    role: "Designer",
    imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/1.webp",
    alt: "Teks Academy Dilshuknagar branch image 1",
  },
  {
    id: 69,
    name: "DilshuknagarBranch2",
    role: "Designer",
    imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/2.webp",
    alt: "Teks Academy Dilshuknagar branch image 2",
  },
  {
    id: 70,
    name: "DilshuknagarBranch3",
    role: "Designer",
    imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/3.webp",
    alt: "Teks Academy Dilshuknagar branch image 3",
  },
  {
    id: 71,
    name: "DilshuknagarBranch4",
    role: "Designer",
    imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/4.webp",
    alt: "Teks Academy Dilshuknagar branch image 4",
  },
  {
    id: 72,
    name: "DilshuknagarBranch5",
    role: "Designer",
    imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/5.webp",
    alt: "Teks Academy Dilshuknagar branch image 5",
  },
  {
    id: 73,
    name: "DilshuknagarBranch6",
    role: "Designer",
    imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/6.webp",
    alt: "Teks Academy Dilshuknagar branch image 6",
  },
  {
    id: 74,
    name: "DilshuknagarBranch7",
    role: "Designer",
    imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/7.webp",
    alt: "Teks Academy Dilshuknagar branch image 7",
  },
  {
    id: 75,
    name: "DilshuknagarBranch8",
    role: "Designer",
    imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/8.webp",
    alt: "Teks Academy Dilshuknagar branch image 8",
  },
  {
    id: 76,
    name: "DilshuknagarBranch9",
    role: "Designer",
    imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/9.webp",
    alt: "Teks Academy Dilshuknagar branch image 9",
  },
  {
    id: 77,
    name: "DilshuknagarBranch10",
    role: "Designer",
    imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/10.webp",
    alt: "Teks Academy Dilshuknagar branch image 10",
  },

    {
      id: 22,
      name: "TeksStudents22",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image24.webp",
      alt: "teks academy press meet ",
    },
    {
      id: 23,
      name: "TeksStudents23",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image25.webp",
      alt: "teks academy inauguration",
    },
    {
      id: 24,
      name: "TeksStudents24",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image26.webp",
      alt: "teks academy inauguration",
    },
    {
      id: 25,
      name: "TeksStudents25",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image27.webp",
      alt: "teks academy inauguration",
    },
    {
      id: 26,
      name: "TeksStudents26",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image28.webp",
      alt: "lamp lighting ceremony",
    },
    {
      id: 27,
      name: "TeksStudents27",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image29.webp",
      alt: "lamp lighting ceremony",
    },
    {
      id: 28,
      name: "TeksStudents28",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image30.webp",
      alt: "awards receiving -teksacademy",
    },
    {
      id: 29,
      name: "TeksStudents29",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image31.webp",
      alt: "awards receiving -teksacademy",
    },
    {
      id: 30,
      name: "TeksStudents30",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image32.webp",
      alt: "zaheeruddin shaik image",
    },
    {
      id: 31,
      name: "TeksStudents31",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image33.webp",
      alt: "teks academy memebers",
    },
    {
      id: 32,
      name: "TeksStudents32",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image34.webp",
      alt: "teks academy memebers",
    },
    {
      id: 33,
      name: "TeksStudents33",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image35.webp",
      alt: "teks academy memebers",
    },
    {
      id: 34,
      name: "TeksStudents34",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image36.webp",
      alt: "teks academy demo sessions",
    },
    {
      id: 35,
      name: "TeksStudents35",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image37.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 35,
      name: "TeksStudents35",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image37.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 36,
      name: "TeksStudents36",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image38.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 37,
      name: "TeksStudents37",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image39.webp",
      alt: "teks academy awards",
    },
    {
      id: 38,
      name: "TeksStudents38",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image40.webp",
      alt: "teks academy workplace",
    },
    {
      id: 39,
      name: "TeksStudents39",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image41.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 40,
      name: "TeksStudents40",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image42.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 41,
      name: "TeksStudents41",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image43.webp",
      alt: "teks academy hr interviews session",
    },
    {
      id: 42,
      name: "TeksStudents42",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image44.webp",
      alt: "teks academy placement drive",
    },
    {
      id: 43,
      name: "TeksStudents43",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image45.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 44,
      name: "TeksStudents44",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image46.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 45,
      name: "TeksStudents45",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image47.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 46,
      name: "TeksStudents46",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image48.webp",
      alt: "teks academy interviews session",
    },
    {
      id: 47,
      name: "TeksStudents47",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image49.webp",
      alt: "teks academy interviews session",
    },
   
  ];
  const [startIndex, setStartIndex] = useState(0);
  const cardsPerPage = 100;
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const handleNext = () => {
    // ... (Your handleNext logic) ...
  };
  const metadata = {
    title: "Teks Academy Training & Event Gallery",
    description:
      ": View photos from student events, workshops, and success stories at Teks Academy.",
  };
  const handlePrev = () => {
    // ... (Your handlePrev logic) ...
  };
  const visibleCards = galleryData.slice(startIndex, startIndex + cardsPerPage);
  useEffect(() => {
    document.title = `${metadata?.title}`;

    let metaDescription = document.querySelector('meta[name="description"]');

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = metadata?.description;
  }, [metadata?.title, metadata?.description]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
  return (
    <>
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative group" onClick={(e) => e.stopPropagation()}>
            {/* Close Icon */}
            <MdClose
              className="absolute -top-12 right-1 text-white text-3xl cursor-pointer hover:text-red-400 transition"
              onClick={() => setSelectedImage(null)}
            />

            {/* Image */}
            <Image
              width={850}
              height={1000}
              src={selectedImage}
              alt="Popup -when click on image"
              className="max-w-[60vw] max-h-[60vh] rounded-lg shadow-2xl transition-all duration-300"
            />

            {/* Left Invisible Hover Zone */}
            <div className="absolute top-0 left-0 h-full w-1/4 group/left pointer-events-auto z-10">
              <MdArrowBackIosNew
                className="opacity-0 group-hover/left:opacity-100 text-orange-400 text-3xl cursor-pointer transition duration-300 hover:scale-125 "
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "0.5rem",
                  transform: "translateY(-50%)",
                }}
                onClick={() => {
                  const currentIndex = galleryData.findIndex(
                    (img) => img.imgsrc === selectedImage
                  );
                  const prevIndex =
                    (currentIndex - 1 + galleryData.length) %
                    galleryData.length;
                  setSelectedImage(galleryData[prevIndex].imgsrc);
                }}
              />
            </div>

            {/* Right Invisible Hover Zone */}
            <div className="absolute top-0 right-0 h-full w-1/4 group/right pointer-events-auto z-10">
              <MdArrowForwardIos
                className="opacity-0 group-hover/right:opacity-100 text-orange-400 text-3xl cursor-pointer transition duration-300 hover:scale-125 drop-shadow-[0_0_4px_white] hover:drop-shadow-[0_0_8px_white]"
                style={{
                  position: "absolute",
                  top: "50%",
                  right: "0.5rem",
                  transform: "translateY(-50%)",
                }}
                onClick={() => {
                  const currentIndex = galleryData.findIndex(
                    (img) => img.imgsrc === selectedImage
                  );
                  const nextIndex = (currentIndex + 1) % galleryData.length;
                  setSelectedImage(galleryData[nextIndex].imgsrc);
                }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-center items-center w-full">
        <div className="relative w-fit flex flex-col ">
          <h1 className="mt-5 font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
            <span className="text-[#2A619D]">Gallery</span>
          </h1>
          <svg
            className="mt-5 absolute top-10  w-full h-auto " // Increased width and height
            viewBox="0 0 110 12"
          >
            <path
              d="M0 10 Q80 -2 190 27"
              stroke="orangered"
              strokeWidth="1.03"
              fill="transparent"
              strokeLinecap="square"
            />
          </svg>
        </div>
      </div>
      <div className="pt-12">
        <div className="flex w-fit h-fit flex-col xs:px-14 sm:px-20 md:px-20 mx-auto">
          <div className="grid sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-5 md:gap-x-5 lg:gap-x-6 xl:gap-x-6 2xl:gap-x-6">
            {visibleCards.map((item, mapIndex) => {
              const isHovered = hoveredIndex === mapIndex;
              return (
                <div
                  key={mapIndex}
                  className="relative w-54 h-60 flex justify-center items-center mb-8"
                >
                  <div className="relative w-full h-full rounded-lg p-1">
                    <div
                      className={`border-anim ${isHovered ? "hovered" : ""}`}
                    ></div>
                    <div
                      className="relative bg-white w-full h-full flex justify-center items-center rounded-lg overflow-hidden image-container"
                      onMouseEnter={() => setHoveredIndex(mapIndex)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <Image
                        className="h-full w-full rounded-lg object-cover"
                        src={item.imgsrc}
                        alt={item.alt}
                        width={300}
                        height={100}
                        onClick={() => setSelectedImage(item.imgsrc)}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <WhatsApp />
    </>
  );
};
export default Gallerypage;
