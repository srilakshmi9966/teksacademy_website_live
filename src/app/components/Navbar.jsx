"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import jsPDF from "jspdf";
import Link from "next/link";
import { ImYoutube } from "react-icons/im";
import { IoCall } from "react-icons/io5";
import Carrer from '../Carrer'
import { FaAward } from "react-icons/fa";
import fireworks from "../../../public/fireworks.gif";
import lastfirework from "../../../public/fireworks3.gif";
import { FaCopy } from "react-icons/fa";
const trophy =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/trophy-star.webp";
// const Awards_Banner = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/Awards_Banner.webp';
import Image from "next/image";
import Awards_Banner_1 from "../../assets/Job-mela.jpg";
import idCrad from "../../assets/jo-id.jpg";
import anim from "../../assets/fireworks.gif";
import Oneononeform from '../Oneononeform'
import { Menu, ChevronDown, ChevronUp, X, Star } from "lucide-react";
import { cn } from "@/lib/utils";



import {
  FaFacebookF,
  FaTwitter,
  FaSkype,
  FaLinkedinIn,
  FaMobileAlt,
  FaInstagram,
} from "react-icons/fa";
import { MdLocationPin } from "react-icons/md";
import { PiStudentBold } from "react-icons/pi";
import { GoClockFill } from "react-icons/go";
const IIT_Logo_navbar =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/linkedin.webp";
const tekslogo =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy_14years.webp";
const teks_mobile =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teks_mobile.webp";
const header =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/header.webp";

import { MdOutlineNoteAlt } from "react-icons/md";
import { FaXTwitter } from "react-icons/fa6";
import DriveThumbnail from '../../assets/DriveThumbnail.png'

const BIM =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/BIM.webp";
const digital_Marketing =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/digital_Marketing.webp";
const python =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/python.webp";
const fullstack =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/fullstack.webp";
const data_science =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_science.webp";
const ameerpet =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/branchnavimg/ameerpet.webp";
const aws_dev =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp";
const bangalore =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/branchnavimg/bangalore.webp";
const dilsuhknagar =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/branchnavimg/dilsuhknagar.webp";
const hiteccity =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/branchnavimg/hiteccity.webp";
const kukataplly =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/branchnavimg/kukataplly.webp";
const mehdipatnam =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/branchnavimg/mehdipatnam.webp";
const salem =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/branchnavimg/salem.webp";
const secunderabad =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/branchnavimg/secunderabad.webp";
const vizag =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/branchnavimg/vizag.webp";

const Navbar = () => {
  const router = useRouter();
  const [isCarrerOpen, setIsCarrerOpen] = useState(false);
  const [isJobmela, SetIsJobmela] = useState(false)
  const pathname = usePathname();
  const handleLogoClick = () => {
    router.push("/");
    //  window.location.reload();
  };
  const popupRef = useRef(null);
const videoRef = useRef(null);
  const [isPaused, setIsPaused] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef(null);
  const [showVideoPopup, setShowVideoPopup] = useState(false);

const hideHeader =
  pathname === "/Jobdescription" ||
  pathname === "/apply-for-jobs";

  useEffect(() => {
    if (showVideoPopup) {
      document.body.style.overflow = "hidden"; // disable scroll
    } else {
      document.body.style.overflow = "auto"; // restore scroll
    }

    // cleanup on unmount
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showVideoPopup]);
  // const [isCarrerOpen, setIsCarrerOpen] = useState(false)
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [showCourses, setShowCourses] = useState(false);
  const [animatingCourses, setAnimatingCourses] = useState([]);

  const [showBranches, setShowBranches] = useState(false);
  const [animatingBranches, setAnimatingBranches] = useState([]);
  const [isScrolling, setIsScrolling] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [profileDetails, setProfileDetails] = useState({
    name: "",
    course: "",
    branch: "",
    id: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  // second popup
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    if (!isOpen) return;

    // Save current scroll position
    const scrollY = window.scrollY;

    // Lock body (works well on iOS & desktop)
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    setMessage("");
    setEmail("");

    return () => {
      // Unlock body and restore scroll position
      const y = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      window.scrollTo(0, parseInt(y || "0") * -1);
    };
  }, [isOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    if (!showSuccess) return;

    // Save current scroll position
    const scrollY = window.scrollY;

    // Lock body (works well on iOS & desktop)
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    setMessage("");
    setEmail("");

    return () => {
      // Unlock body and restore scroll position
      const y = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      window.scrollTo(0, parseInt(y || "0") * -1);
    };
  }, [showSuccess]);

  const courses = [
    {
      id: 1,
      name: "Full-Stack Python",
      href: "/courses/best-full-stack-python-development-course-training-institute",
      image: python,
      category: "Programming",
      theory:
        "The Full-Stack Python course includes the prime elements of Python and web frameworks like Django, Flask, and more.",
    },
    {
      id: 2,
      name: "Full-Stack Java",
      href: "/courses/best-full-stack-java-development-course-training-institute",
      image: fullstack,
      category: "Programming",
      theory:
        "Learn Full-Stack Java using Core Java, Spring Boot, Hibernate, and front-end tools with real-time project exposure.",
    },
    {
      id: 3,
      name: "Data Science",
      href: "/courses/best-data-science-course-training-institute",
      image: data_science,
      category: "Programming",
      theory:
        "Become a Data Science professional by learning Python, Machine Learning, Power BI, and live data analytics projects.",
    },
    {
      id: 4,
      name: "AWS & DevOps",
      href: "/courses/best-awsplusdevops-course-training-institute",
      image: aws_dev,
      category: "AWS & DevOps",
      theory:
        "Master AWS & DevOps with hands-on training in Cloud Computing, CI/CD, Docker, Jenkins, and Kubernetes deployment practices.",
    },
    {
      id: 5,
      name: "Digital Marketing",
      href: "/courses/best-digital-marketing-course-training-institute",
      image: digital_Marketing,
      category: "Digital Marketing",
      theory:
        "Get trained in SEO, Google Ads, Analytics, Social Media Marketing, and Content Strategy in this industry-ready program.",
    },
    {
      id: 6,
      name: "BIM",
      href: "/courses/best-bim-building-information-modeling-course-training-institute",
      image: BIM,
      category: "B.I.M",
      theory:
        "Learn Revit, AutoCAD, Navisworks, and BIM coordination techniques with practical training in AEC-focused BIM Course.",
    },
  ];

  const branches = [
    {
      id: 1,
      name: "Ameerpet",
      href: "/branch/best-software-training-institute-ameerpet",
      image: ameerpet,
      mobile: "78159 24610",
      location: {
        address:
          "Ground Floor (G2), Sree Swathi Anukar Building, Kumar Basti, 2nd besides of the Passport Office, AAA Mall Road, Ameerpet, Hyderabad, Telangana 500016",
      },
    },

    {
      id: 2,
      name: "Hitec City",
      href: "/branch/best-software-training-institute-hiteccity",
      image: hiteccity,
      mobile: "78159 24622",
      location: {
        address:
          " Plot No. 30, 3rd Floor, Cyber Heights, H. No: 1, 99/64/30, Rohini Layout Rd, Madhapur, Hyderabad, Telangana 500018",
      },
    },
    {
      id: 3,
      name: "Secunderabad",
      href: "/branch/best-software-training-institute-secunderabad",
      image: secunderabad,
      mobile: "92814 66365",
      location: {
        address:
          "H.no: 9- 1-127/4, Flat No: 501 & 502 5th Floor, Amsri Faust Building, S.D. Road, Secunderabad, Telangana 500025",
      },
    },
    {
      id: 4,
      name: "Dilsukhnagar",
      href: "/branch/best-software-training-institute-dilsukhnagar",
      image: dilsuhknagar,
      mobile: "78159 24700",
      location: {
        address:
          "5th Floor, Padmavathi Complex, H.No. 16, 11-477/3/2/1, Dilsukh Nagar Main Rd, above Poornima Furnitures, opp. Pillar No 1521, Hyderabad, Telangana 500060",
      },
    },

    {
      id: 5,
      name: "Mehdipatnam",
      href: "/branch/best-software-training-institute-mehdipatnam",
      image: mehdipatnam,
      mobile: "98660 47567",
      location: {
        address:
          " 1st Floor, Safa Arcade, Asif Nagar, Mehdipatnam, Hyderabad, 500028",
      },
    },
    {
      id: 6,
      name: "Kukatpally",
      href: "/branch/best-software-training-institute-kukatpally",
      image: kukataplly,
      mobile: "86884 08352",
      location: {
        address:
          "2-22-293, Maruti Complex, Plot No 1, near KPHB Metro, Bhagya Nagar Colony, Kukatpally, Hyderabad, Telangana 500085",
      },
    },
    {
      id: 7,
      name: "Bangalore",
      href: "/branch/best-software-training-institute-bangalore",
      image: bangalore,
      mobile: "70754 63275",
      location: {
        address:
          " First floor, Udipi Vaibhav, Subbaiah Reddy Colony, Aswath Nagar, Marathahalli, Bengaluru, Karnataka 560037",
      },
    },

    {
      id: 8,
      name: "Visakhapatnam",
      href: "/branch/best-software-training-institute-visakhapatnam",
      image: vizag,
      mobile: "91333 08352",
      location: {
        address:
          " 3rd Floor, Bank of Baroda Building, 1st Ln, opp. Hotel Budhil Park, Opposite ANR Shopping Mall, Dwaraka Nagar, Visakhapatnam, Andhra Pradesh 530016",
      },
    },
    {
      id: 9,
      name: "Salem",
      href: "/branch/best-software-training-institute-salem",
      image: salem,
      mobile: "97885 77788",
      location: {
        address:
          "D. No B 26 Rajaji street Swarnapuri Salem -636004 Tamil Nadu ",
      },
    },
  ];
  const navigation = [
    { name: "Home", href: "/" },
    { name: "Courses", href: "#", hasMegaMenu: true },
    {
      name: "Branches",
      href: "#",
      branchMegaMenu: true,
    },
    { name: "Success\u00A0Stories", href: "/success-stories" },
    {
      name: "Resources",
      dropdown: ["Ebook", "Video Lectures", "Interview\u00A0Questions"],
    },
    {
      name: "Discover",
      dropdown: [
        "About\u00A0Us",
        "Gallery",
        "Media",
        "Contact\u00A0Us",
        "Support",
      ],
    },
    {
      name: "Placements",
      dropdown: ["Alumni", "Recruiters"],
    },
  ];

  const customPaths = {
    Branch: {
      Bangalore: "/branch/best-software-training-institute-bangalore",
      HitecCity: "/branch/best-software-training-institute-hitec-city",
      Ameerpet: "/branch/best-software-training-institute-ameerpet",
      Dilsukhnagar: "/branch/best-software-training-institute-dilsukhnagar",
      Secunderabad: "/branch/best-software-training-institute-secunderabad",
      Kukatpally: "/branch/best-software-training-institute-kukatpally",
      Mehdipatnam: "/branch/best-software-training-institute-mehdipatnam",
      Visakhapatnam: "/branch/best-software-training-institute-visakhapatnam",
    },
    Resources: {
      Ebook: "/resources/ebook",
      VideoLectures: "https://www.youtube.com/@teksacademy/playlists",
      InterviewQuestions: "/resources/interview-questions",
      Blog: "/resources/blog",
      // Skill:"/resources/skill",
    },
    Discover: {
      AboutUs: "/discover/about-us",
      Gallery: "/discover/gallery",
      Media: "/discover/media",
      ContactUs: "/discover/contact-us",
      Support: "/discover/support",
    },
    Placements: {
      Alumni: "/placements/alumni",
      Recruiters: "/placements/recruiters",
    },
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (!menuOpen) {
      setAnimatingCourses([]);
      setTimeout(() => {
        setAnimatingCourses(courses.map((course) => course.id));
      }, 100);
    }
  };

  const handleDropdownClick = (dropdown) => {
    if (dropdown === "Courses") {
      setShowCourses(!showCourses);
      setAnimatingCourses(
        showCourses ? [] : courses.map((course) => course.id)
      );
    } else if (dropdown === "Branches") {
      setShowBranches(!showBranches);
      setAnimatingBranches(
        showBranches ? [] : branches.map((branch) => branch.id)
      );
    } else {
      setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
    }
  };

  const handleMouseEnter = (navName) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (navName === "Courses") {
      setShowCourses(true);
      setAnimatingCourses([]);

      setShowBranches(false);
      setAnimatingBranches([]);

      setTimeout(() => {
        setAnimatingCourses(courses.map((course) => course.id));
      }, 100);
    } else if (navName === "Branches") {
      setShowCourses(false);
      setAnimatingCourses([]);

      setShowBranches(true);
      setAnimatingBranches([]);

      setTimeout(() => {
        setAnimatingBranches(branches.map((branches) => branches.id));
      }, 100);
    }
  };

  const handleMouseLeave = (navName) => {
    if (navName === "Courses") {
      timeoutRef.current = setTimeout(() => {
        setShowCourses(false);
        setAnimatingCourses([]);
      }, 100);
    } else if (navName === "Branches") {
      timeoutRef.current = setTimeout(() => {
        setShowBranches(false);
        setAnimatingBranches([]);
      }, 100);
    }
  };

  const [dropDownManage, SetDropDownManage] = useState("");
  const enterDropDown = (itemName) => {
    SetDropDownManage(itemName);
  };
  const leaveDropDown = () => {
    SetDropDownManage("");
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const [openNavxl, setOpenNavXl] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth >= 1024;
    }
    return false;
  });

  const [openNavLg, setOpenNavLg] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth >= 768;
    }
    return false;
  });

  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== "undefined") {
        setOpenNavXl(window.innerWidth >= 1024);
        setOpenNavLg(window.innerWidth >= 768);
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolling(true);
      } else {
        setIsScrolling(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e) => {
    e.preventDefault();
    window.location.href = href;
  };

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleRegister = async () => {
    setMessage("Registrations are closed for this job mela");
    // if (!validateEmail(email)) {
    //   setMessage("❌ Please enter a valid email address.");
    //   return;
    // }

    // setIsLoading(true);

    // try {
    //   const githubUrl = `${apiUrl}/jobs/jobmelacheck`;

    //   const response = await fetch(githubUrl, {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({ email }),
    //   });

    //   const result = await response.json();

    //   if (response.status === 200 && result?.data) {
    //     const { student, jobMela } = result.data;

    //     setProfileDetails({
    //       name: student?.name || "",
    //       course: student?.courses || "",
    //       branch: student?.branch || "",
    //       id: jobMela?.registration_id || "",
    //     });

    //     setIsOpen(false);
    //     setShowSuccess(true);
    //   } else {
    //     setMessage(
    //       result?.message || "❌ Invalid user or registration not found."
    //     );
    //   }
    // } catch (error) {
    //   console.error("Registration Error:", error);
    //   setMessage("❌ Something went wrong. Please try again later.");
    // } finally {
    //   // This block will always run, whether there's an error or not
    //   setIsLoading(false);
    // }
  };

  const generateIDCard = async (profileDetails) => {
    console.log("profileDetails", profileDetails);
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4", // Initial format
    });

    const { name, course, branch, id } = profileDetails;

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Calculate image dimensions to take up 90% of page width, maintaining aspect ratio
    const imgData = idCrad.src;
    const imgProps = pdf.getImageProperties(imgData);
    const imgWidth = pageWidth * 0.9;
    const imgHeight = (imgProps.height * imgWidth) / imgProps.width;

    const imageX = (pageWidth - imgWidth) / 1;
    const imageY = (pageHeight - imgHeight) / 1;

    // Add the image to the PDF
    pdf.addImage(imgData, "JPEG", 12, 8, imgWidth, imgHeight);

    const detailsX = imageX + imgWidth / 2;
    const detailsWidth = imgWidth / 2 - 10;
    const detailsY = imageY + 20;

    const maxWidth = detailsWidth * 0.8;

    const courseLines = pdf.splitTextToSize(`Course : ${course}`, maxWidth);
    const nameLines = pdf.splitTextToSize(name, maxWidth);

    let yPos = 30;

    // Add name
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(12);
    pdf.setTextColor(255, 255, 255);
    pdf.text(nameLines, detailsX + 20, yPos);

    yPos += nameLines.length * 6;

    // Add course
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(12);
    pdf.setTextColor(255, 255, 255);
    pdf.text(courseLines, detailsX + 20, yPos + 1);

    yPos += courseLines.length * 6; // Adjust 6 for appropriate line spacing
    // Add branch
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(12);
    pdf.setTextColor(255, 255, 255);
    pdf.text(`Branch : ${branch}`, detailsX + 20, yPos + 2);

    yPos += 12;
    // Add ID
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.setTextColor(255, 255, 255);
    pdf.text(`ID : ${id}`, detailsX + 20, yPos);

    // Save the PDF
    const currentDate = new Date();
    const dateString = currentDate.toISOString().split("T")[0];
    const filename = `ID_Card_${name.replace(/\s+/g, "_")}_${dateString}.pdf`;

    pdf.save(filename);
  };

  return (
    <>
      {/* Top Bar */}
      <div
        className={`bg-white sticky top-0 z-50 w-full transition-all duration-300 ${isScrolling ? "navbar-scroll" : ""
          }`}
      >
        <div className="w-full bg-[#2a619d] text-white">
          <div className="main_container mx-auto">
            <div className="flex items-center justify-between w-full py-1 px-2 lg:py-1 xl:py-[2px] 3xl:py-4 text-sm">
              {/* Left Column */}
              {openNavxl && (
                <div className="flex space-x-4 xl:space-x-3 2xl:space-x-5 font-medium items-center">
                  {/* Phone */}
                  <a href="tel:18001204748" className="flex items-center">
                    <IoCall className="text-[14px] xl:text-[18px] 2xl:text-[20px] 3xl:text-[24px] mr-1 text-[#FE543D]" />
                    <span className="text-[9px] lg:text-[13px] xl:text-[10px] 2xl:text-[12px] 3xl:text-[16px]">
                      1800-120-4748
                    </span>
                  </a>

                  {/* App Download */}
                  <Link
                    target="_blank"
                    href="https://play.google.com/store/apps/details?id=com.teksacademystudentmobile&pcampaignid=web_share"
                    className="hover:underline flex items-center font-normal gap-[3px]"
                  >
                    <FaMobileAlt className="text-[12px] xl:text-[16px] 2xl:text-[18px] 3xl:text-[22px] ml-5 text-[#FE543D]" />
                    <span className="text-[9px] lg:text-[11px] xl:text-[10px] 2xl:text-[12px] 3xl:text-[16px]">
                      Download Mobile App
                    </span>
                  </Link>

                  {/* Blogs */}
                  <Link
                    href="/blogs"
                    target="_blank"
                    className="hover:underline flex items-center gap-[3px]"
                  >
                    <MdOutlineNoteAlt className="text-[14px] xl:text-[18px] 2xl:text-[20px] 3xl:text-[24px] ml-5 text-[#FE543D]" />
                    <span className="text-[9px] lg:text-[11px] xl:text-[10px] 2xl:text-[12px] 3xl:text-[16px]">
                      Blogs
                    </span>
                  </Link>
                </div>
              )}

              {/* Center Column - Festival Offer */}
              <div
                onClick={() => setShowVideoPopup(true)}
                className="cursor-pointer flex items-center justify-center gap-2 text-white text-[12px] font-normal py-1 px-2 
      text-center rounded bg-red-600 shadow-md animate-zoom-loop whitespace-nowrap"
              >
                <div className=" xs:inline xl:hidden">Job Mela</div>
                <Star
                  className="w-5 h-5 text-yellow-300 animate-spin drop-shadow-lg hidden xl:inline"
                  style={{ animationDuration: "2.5s" }}
                />

                <span
                  className="hidden font-bold xl:inline text-white"
                  style={{ animationDuration: "1.8s" }}
                >
                  Mega Job Mela
                </span>

                <Star
                  className="w-5 h-5 text-yellow-300 animate-spin drop-shadow-lg hidden xl:inline"
                  style={{ animationDuration: "2.5s" }}
                />
              </div>
              {showVideoPopup && (
                <div className="fixed  top-0 h-screen inset-0 flex items-center justify-center bg-black/70 z-[9999]"
                onClick={() => setShowVideoPopup(false)} >
                  <div className="relative bg-gray-200 w-full  p-5 rounded-xl  max-w-2xl text-center"
                  onClick={(e) => e.stopPropagation()}>
                    {/* ❌ Close button */}
                    <button
                      onClick={() => setShowVideoPopup(false)}
                      className="absolute top-0 right-2 z-50 text-gray-600 hover:text-red-600 text-2xl font-bold"
                    >
                      ×
                    </button>
                  
                    <video
                      className="rounded-lg  w-full h-[472px] object-cover"
                      controls
                      autoPlay
                      muted
                      poster={DriveThumbnail.src}
                      // ✅ use .src here
                    >
                      <source className="w-full h-[472px]" src="https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/videossection/glimpse_video_for_website.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    
                    <div className="mt-3 font-semibold text-black text-lg">
                      Exclusive job mela for teksacademy students
                    </div>

                    <button
                      onClick={() => {
                        SetIsJobmela(true);
                        setShowVideoPopup(false);
                      }}
                      className="mt-4 px-4 py-4 bg-[#FE543D] text-white rounded-lg text-lg font-semibold"
                    >
                      Enroll with Teks academy
                    </button>
                  </div>

                </div>
              )}

              {/* Form Popup */}
              <Carrer isOpen={isJobmela} onClose={() => SetIsJobmela(false)} />


              <div className="flex items-center gap-4 xl:gap-3 2xl:gap-5 justify-end">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setIsCarrerOpen(true);
                  }}
                  className="carrer-gradient-border text-[9px] lg:text-[11px] xl:text-[10px] 2xl:text-[12px] 3xl:text-[16px] px-2 py-1 transition duration-300"
                >
                  1:1 Career Guidance
                </button>
                <Oneononeform
                  isOpen={isCarrerOpen}
                  onClose={() => setIsCarrerOpen(false)}
                />

                <Link
                  href="https://students.teksacademy.com/auth/login/"
                  target="_blank"
                  className="hover:underline flex items-center gap-[3px]"
                >
                  <PiStudentBold className="text-[14px] xl:text-[18px] 2xl:text-[20px] 3xl:text-[24px] text-[#FE543D]" />
                  <span className="text-[9px] lg:text-[11px] xl:text-[10px] 2xl:text-[12px] 3xl:text-[16px]">
                    Student Login
                  </span>
                </Link>

                {openNavLg && (
                  <div className="flex items-center space-x-4">
                    <Link
                      href="https://www.facebook.com/teksacademy"
                      target="_blank"
                      className="hover:text-[#FE543D]"
                    >
                      <FaFacebookF className="text-[8px] lg:text-[12px] 2xl:text-[14px] 3xl:text-[16px]" />
                    </Link>
                    <Link
                      href="https://www.instagram.com/teks_academy/"
                      target="_blank"
                      className="hover:text-[#FE543D]"
                    >
                      <FaInstagram className="text-[8px] lg:text-[12px] 2xl:text-[14px] 3xl:text-[18px]" />
                    </Link>
                    <Link
                      href="https://www.youtube.com/@teksacademy/playlists"
                      target="_blank"
                      className="hover:text-[#FE543D]"
                    >
                      <ImYoutube className="text-[8px] lg:text-[12px] 2xl:text-[14px] 3xl:text-[18px]" />
                    </Link>
                    <Link
                      href="https://www.linkedin.com/company/teks-academy"
                      target="_blank"
                      className="hover:text-[#FE543D]"
                    >
                      <FaLinkedinIn className="text-[8px] lg:text-[12px] 2xl:text-[14px] 3xl:text-[18px]" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div>
          <nav className="shadow-lg w-full bg-white cursor-pointer">
            <div className="main_container mx-auto">
              <div className="flex p-2 md:px-4 3xl:py-3 lg:px-0 gap-x-2 sm:gap-x-0 justify-between h-full">
                <div className="flex items-center justify-center ">
                  <div onClick={handleLogoClick}>
                    {openNavxl ? (
                      <img
                        src={tekslogo}
                        alt="teksacademy logo"
                        className="h-10 my-1 w-[340px] 2xl:w-[520px] 2xl:h-12 3xl:w-[660px] 3xl:h-[60px] cursor-pointer"
                      />
                    ) : (
                      <img
                        src={teks_mobile}
                        alt="Teksacademy Mobile Logo"
                        className="w-[284px] h-10 cursor-pointer"
                      />
                    )}
                  </div>
                </div>

                {/* Desktop Navigation and Mobile menu button */}
                {openNavxl ? (
                  <div className="flex w-full items-center justify-end z-[101] relative">
                    {navigation.map((item) => (
                      <div
                        key={item.name}
                        className="relative group"
                        onMouseEnter={() => {
                          (item.hasMegaMenu && handleMouseEnter(item.name)) ||
                            (item.branchMegaMenu &&
                              handleMouseEnter(item.name));
                        }}
                        onMouseLeave={() => {
                          (item.hasMegaMenu && handleMouseLeave(item.name)) ||
                            (item.branchMegaMenu &&
                              handleMouseLeave(item.name));
                        }}
                      >
                        {item.dropdown ? (
                          <div
                            className="relative "
                            onMouseEnter={() => enterDropDown(item.name)}
                            onMouseLeave={() => leaveDropDown(item.name)}
                          >
                            <button
                              className={cn(
                                "flex items-center mr-[10px] text-[14px] 2xl:text-[15px] 3xl:text-[1.2rem] text-gray-700 hover:text-[#FC6441] p-2 xl:py-2 2xl:py-3 2xl:mx-[6px] 3xl:mx-[10px] font-bold rounded-md transition-colors",
                                dropDownManage === item.name && "text-[#2a619d]"
                              )}
                            >
                              {item.name} {/* dropdown */}
                              {dropDownManage === item.name ? (
                                <ChevronUp
                                  className="2xl:ml-1 h-4 w-4 font-bold "
                                  strokeWidth={3}
                                />
                              ) : (
                                <ChevronDown
                                  className="2xl:ml-1 h-4 w-4 text-gray-500"
                                  strokeWidth={3}
                                />
                              )}
                            </button>
                            {dropDownManage === item.name && (
                              <div className="absolute left-0 mt-0 w-48  xl:top-9 2xl:top-11 3xl:top-13 bg-white z-[110] rounded-md shadow-lg">
                                {item.dropdown.map((subItem) => {
                                  const subName = subItem.replace(/\s/g, "");
                                  const fullPath =
                                    customPaths[item.name][subName];
                                  const isVideoLectures =
                                    subItem === "Video Lectures";
                                  return (
                                    <Link
                                      key={subItem}
                                      href={fullPath}
                                      className="text-[13px] 2xl:text-[14px] 3xl:text-[1rem] block px-4 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-[#FC6441]"
                                      {...(isVideoLectures
                                        ? {
                                          target: "_blank",
                                          rel: "noopener noreferrer",
                                        }
                                        : {})}
                                    >
                                      {subItem}
                                    </Link>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center">
                            <Link
                              href={item.href}
                              className={cn(
                                "flex items-center mr-[10px] text-[14px] 2xl:text-[15px] 3xl:text-[1.2rem] text-gray-700 hover:text-[#FC6441] 2xl:p-2 2xl:mx-[9px] 3xl:mx-[10px] font-bold rounded-md transition-colors",
                                pathname === item.href && "text-[#FC6441]"
                              )}
                            >
                              {item.name}
                              {/* navbar_title */}
                              {item.hasMegaMenu && (
                                <ChevronDown
                                  strokeWidth={3}
                                  className={cn(
                                    "2xl:ml-1 h-4 w-4 transition-transform duration-200",
                                    showCourses && "rotate-180"
                                  )}
                                />
                              )}
                              {item.branchMegaMenu && (
                                <ChevronDown
                                  strokeWidth={3}
                                  className={cn(
                                    "2xl:ml-1 h-4 w-4 transition-transform duration-200",
                                    showBranches && "rotate-180"
                                  )}
                                />
                              )}
                            </Link>
                          </div>
                        )}

                        {item.hasMegaMenu && showCourses && (
                          <div className="absolute bg-white -translate-y-2 left-0 mt-2 xl:w-[800px] 2xl:w-[900px] rounded-lg shadow-xl z-50 transform -translate-x-1/3">
                            <div className="grid grid-cols-2 gap-y-2 gap-x-3 p-6">
                              {courses.map((course, index) => (
                                <div
                                  key={course.id}
                                  className={cn(
                                    "transform opacity-0 rounded-lg  transition-all duration-300 ease-out",
                                    animatingCourses.includes(course.id) &&
                                    "opacity-100 translate-y-0"
                                  )}
                                  style={{
                                    transitionDelay: `${animatingCourses.indexOf(course.id) * 100
                                      }ms`,
                                  }}
                                >
                                  <Link
                                    href={course.href}
                                    onClick={() => handleMouseLeave("Courses")}
                                    key={index + 1}
                                  >
                                    <div className="group relative hover:outline hover:outline-1 hover:outline-[#2a619d] flex h-[4.6rem] shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                      <div className="flex w-1/6 h-full justify-center items-center">
                                        <Image
                                          width={120}
                                          height={160}
                                          src={course.image}
                                          alt={course.name}
                                          className="w-16 p-[0.8rem] h-16  rounded-2xl transition-transform duration-300"
                                        />
                                      </div>

                                      <div className="px-1 w-5/6 flex flex-col justify-center h-full py-2">
                                        <h3 className="text-[13px] 3xl:text-[14px] text-[#2a619d] font-semibold transition-colors">
                                          {course.name}
                                        </h3>
                                        <div className="text-[10px] 3xl:text-xs text-gray-400">
                                          {course.theory}
                                        </div>
                                      </div>
                                    </div>
                                  </Link>
                                </div>
                              ))}
                            </div>
                            <div className="w-full flex justify-center">
                              <Link
                                onClick={() => {
                                  handleMouseLeave("Courses");
                                }}
                                className="pb-2 text-sm text-[#2a619d] font-semibold hover:underline hover:text-sm"
                                href="/course"
                              >
                                Know more
                              </Link>
                            </div>
                          </div>
                        )}

                        {item.branchMegaMenu && showBranches && (
                          <div className="absolute bg-white left-0 mt-2 -translate-y-2 xl:w-[850px] w-[900px] rounded-lg shadow-xl z-50 transform -translate-x-1/3">
                            <div className="grid grid-cols-3 gap-3 p-6">
                              {branches.map((branch) => (
                                <div
                                  key={branch.id}
                                  className={cn(
                                    "transform opacity-0 rounded-lg  transition-all duration-300 ease-out",
                                    animatingBranches.includes(branch.id) &&
                                    "opacity-100 translate-y-0"
                                  )}
                                  style={{
                                    transitionDelay: `${animatingBranches.indexOf(branch.id) * 100
                                      }`,
                                  }}
                                >
                                  <Link
                                    href={branch.href}
                                    onClick={() => {
                                      handleMouseLeave("Branch");
                                      handleClick();
                                    }}
                                  >
                                    <div className="group relative hover:outline hover:outline-1 hover:outline-[#2a619d] flex h-fit shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                      <div className="aspect-w-16 w-1/4 flex justify-center items-center aspect-h-9">
                                        <Image
                                          width={120}
                                          height={160}
                                          src={branch.image}
                                          alt={branch.name}
                                          className="w-16 p-[0.8rem] h-16 "
                                        />
                                      </div>

                                      <div className="w-3/4 flex flex-col justify-center">
                                        <h3 className="text-[13px] 3xl:text-[14px] text-[#2a619d] font-semibold transition-colors">
                                          {branch.name}
                                        </h3>
                                        <div className="font-medium text-gray-400 w-40">
                                          <span className="block w-full text-[10px] 3xl:text-xs truncate text-gray-400 font-semibold  transition-colors">
                                            +91 {branch.mobile}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </Link>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                    <Link
                      className="bg-[#FE543D] px-[8px] 3xl:px-[10px] py-[3px] 3xl:py-[4px] 2xl:ml-2 3xl:ml-4 flex justify-center items-center rounded-[4px] text-white text-[14px] 2xl:text-[15px] 3xl:text-[1.2rem]"
                      href={"/apply-for-jobs"}
                    >
                      Apply&nbsp;for&nbsp;Jobs
                    </Link>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <button
                      onClick={toggleMenu}
                      className="inline-flex items-center justify-center rounded-md text-gray-700 hover:bg-gray-50"
                    >
                      {menuOpen ? (
                        <X className="transition-transform w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10" />
                      ) : (
                        <Menu className="transition-transform w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile menu */}
            {!openNavxl && (
              <div
                className={cn(
                  "transition-all w-full duration-300 ease-in-out overflow-hidden bg-white fixed",
                  menuOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <div className="px-2 pt-2 pb-3 space-y-1 ">
                  {navigation.map((item) => (
                    <div
                      key={item.name}
                      className="border-b border-gray-100 last:border-0"
                    >
                      {item.dropdown ? (
                        <div>
                          <button
                            onClick={() => handleDropdownClick(item.name)}
                            className={`text-sm sm:text-lg md:text-lg lg:text-lg xl:text-lg 2xl:text-lg 3xl:text-sm 4xl:text-sm w-full flex items-center justify-between px-4 py-3 font-medium  ${activeDropdown === item.name
                                ? "text-[#FC6441]"
                                : "text-gray-700"
                              } hover:bg-gray-50 rounded-md`}
                          >
                            {item.name}
                            {activeDropdown === item.name ? (
                              <ChevronUp className="h-5 w-5" />
                            ) : (
                              <ChevronDown className="h-5 w-5" />
                            )}
                          </button>
                          <div
                            className={cn(
                              "overflow-hidden transition-all duration-300",
                              activeDropdown === item.name
                                ? "max-h-96"
                                : "max-h-0"
                            )}
                          >
                            <div className="bg-gray-50  px-4 py-2 space-y-1">
                              {item.dropdown.map((subItem) => {
                                const subName = subItem.replace(/\s/g, "");
                                const fullPath =
                                  customPaths[item.name][subName];
                                const isVideoLectures =
                                  subItem === "Video Lectures"; // Check if it's Video Lectures

                                return (
                                  <Link
                                    key={subItem}
                                    href={fullPath}
                                    onClick={() => {
                                      setMenuOpen(false);
                                      handleDropdownClick(item.name);
                                    }}
                                    className="block px-4 py-2 text-sm text-gray-600 hover:text-[#FC6441] hover:bg-gray-100 rounded-md"
                                    {...(isVideoLectures
                                      ? {
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                      }
                                      : {})} // Open in new tab only for Video Lectures
                                  >
                                    {subItem}
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <Link
                            href={item.href}
                            onClick={() => {
                              handleDropdownClick(item.name);
                              !item.hasMegaMenu &&
                                !item.branchMegaMenu &&
                                setMenuOpen(false);
                            }}
                            className={`flex  ${showCourses &&
                              item.hasMegaMenu &&
                              "text-[#FC6441]"
                              } items-center justify-between`}
                          >
                            {/* {console.log(!item.hasMegaMenu,'+',!item.branchMegaMenu,' find --> ',!item.hasMegaMenu && !item.branchMegaMenu)} */}
                            <div
                              className={cn(
                                "text-sm sm:text-lg md:text-lg lg:text-lg xl:text-lg 2xl:text-lg 3xl:text-sm 4xl:text-sm block px-4 py-3 font-medium rounded-md",
                                pathname === item.href
                                  ? "text-[#FC6441]"
                                  : "text-gray-700 hover:text-[#FC6441]",
                                showBranches &&
                                item.branchMegaMenu &&
                                "text-[#FC6441]",
                                showCourses &&
                                item.hasMegaMenu &&
                                "text-[#FC6441]"
                              )}
                            >
                              {item.name}
                            </div>
                            {item.hasMegaMenu && (
                              <button
                                onClick={() => handleDropdownClick("Courses")}
                                className="p-3"
                              >
                                {showCourses ? (
                                  <ChevronUp className="h-5 w-5" />
                                ) : (
                                  <ChevronDown className="h-5 w-5" />
                                )}
                              </button>
                            )}

                            {item.branchMegaMenu && (
                              <button
                                onClick={() => handleDropdownClick("Branch")}
                                className="p-3"
                              >
                                {showBranches ? (
                                  <ChevronUp className={`h-5 w-5`} />
                                ) : (
                                  <ChevronDown className="h-5 w-5" />
                                )}
                              </button>
                            )}
                          </Link>
                          {item.hasMegaMenu && (
                            <div
                              onClick={() => {
                                setMenuOpen(false);
                                setShowCourses(false);
                              }}
                              className={cn(
                                "overflow-hidden bg-white transition-all duration-300",
                                showCourses
                                  ? "max-h-[2000px] opacity-100"
                                  : "max-h-0 opacity-0"
                              )}
                            >
                              <div className="grid grid-cols-1 h-[270px] lg:h-72 overflow-hidden overflow-y-auto gap-2 p-4">
                                {courses.map((course) => (
                                  <div
                                    key={course.id}
                                    className={cn(
                                      "transform opacity-0 transition-all duration-300 ease-out",
                                      animatingCourses.includes(course.id) &&
                                      "opacity-100 translate-x-0"
                                    )}
                                    style={{
                                      transitionDelay: `${animatingCourses.indexOf(course.id) * 50
                                        }ms`,
                                    }}
                                  >
                                    <Link href={course.href}>
                                      <div className="group relative hover:outline hover:outline-1 hover:outline-[#2a619d] flex h-fit shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                        <div className="flex w-1/5 p-4 lg:p-3 lg:w-1/12 h-full justify-center items-center">
                                          <img
                                            src={course.image}
                                            alt={course.name}
                                            className="object-cover transition-transform duration-300"
                                          />
                                        </div>

                                        <div className="flex justify-center flex-col px-1 w-4/5 lg:w-11/12 h-full py-2">
                                          <h3 className="text-[0.8rem] pb-1 text-[#2a619d] font-semibold transition-colors">
                                            {course.name}
                                          </h3>
                                          <div className="text-[10px] text-gray-400">
                                            {course.theory}
                                          </div>
                                        </div>
                                      </div>
                                    </Link>
                                  </div>
                                ))}
                              </div>
                              <div className="w-full flex justify-center">
                                <Link
                                  onClick={() => {
                                    handleMouseLeave("Courses");
                                  }}
                                  className="pb-2 text-sm text-[#2a619d] font-semibold hover:underline hover:text-sm"
                                  href="/course"
                                >
                                  Know more
                                </Link>
                              </div>
                            </div>
                          )}
                          {item.branchMegaMenu && (
                            <div
                              className={cn(
                                "overflow-hidden transition-all duration-300",
                                showBranches
                                  ? "max-h-[2000px] opacity-100"
                                  : "max-h-0 opacity-0"
                              )}
                            >
                              <div className="grid grid-cols-1 h-[270px] lg:h-72 overflow-hidden overflow-y-auto gap-2 p-4">
                                {branches.map((branch) => {
                                  return (
                                    <div
                                      key={branch.id}
                                      onClick={() => {
                                        setMenuOpen(false);
                                        setShowBranches(false);
                                      }}
                                      className={cn(
                                        "transform opacity-0 transition-all duration-300 ease-out",
                                        animatingBranches.includes(branch.id) &&
                                        "opacity-100 translate-x-0"
                                      )}
                                      style={{
                                        transitionDelay: `${animatingBranches.indexOf(branch.id) *
                                          50
                                          }`,
                                      }}
                                    >
                                      <Link href={branch.href}>
                                        <div className="group relative hover:outline hover:outline-1 hover:outline-[#2a619d] flex shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                          <div className="flex w-1/5 p-3 lg:w-1/12 h-full justify-center items-center">
                                            <img
                                              src={branch.image}
                                              alt={branch.name}
                                              className="object-cover rounded-2xl transition-transform duration-300"
                                            />
                                          </div>

                                          <div className="flex flex-col w-4/5 lg:w-11/12 justify-center">
                                            <h3 className="text-[0.8rem] text-[#2a619d] font-semibold transition-colors">
                                              {branch.name}
                                            </h3>
                                            <div className="font-medium text-gray-400 w-4/5">
                                              <span className="block w-full text-[10px] truncate text-gray-400 font-semibold transition-colors">
                                                {branch.location?.address}
                                              </span>
                                            </div>
                                          </div>
                                        </div>
                                      </Link>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="w-full flex justify-start items-center pt-2 px-4">
                    <Link
                      onClick={() => setMenuOpen(false)}
                      className="bg-[#FE543D] flex w-fit py-1 px-2 justify-center items-center rounded-[4px] text-white text-[0.8rem] sm:text-[1rem]"
                      href={"/apply-for-jobs"}
                    >
                      Apply&nbsp;for&nbsp;Jobs
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </nav>
        </div>
      </div>
      {/* {openNavLg && (
      <div className="relative w-full h-10 xl:h-12 2xl:h-14 3xl:h-16
                bg-gradient-to-r from-[#06162f] via-[#415a70] via-[#cbf1fc] to-white">

  
    <div className="absolute inset-y-0 right-20 flex items-center max-w-[220px] ">
      <Image
        src={IIT_Logo_navbar}
        width={100}
        height={80}
        alt="header IIT-Guwahati logo"
        className="w-28 md:w-36 md:h-10 lg:w-52 lg:h-auto object-contain"
        priority
      />
    </div>

  </div>
      )} */}
    {openNavLg && !hideHeader && (
  <div className="relative w-full h-10 xl:h-12 2xl:h-14 3xl:h-16
    bg-gradient-to-r from-[#06162f] via-[#415a70] via-[#cbf1fc] to-white">

    {/* IIT Logo */}
    <div className="absolute inset-y-0 right-20 flex items-center max-w-[220px]">
      <Image
        src={IIT_Logo_navbar}
        width={100}
        height={80}
        alt="header IIT-Guwahati logo"
        className="w-28 md:w-36 md:h-10 lg:w-52 lg:h-auto object-contain"
        priority
      />
    </div>

  </div>
)}
    </>
  );
};

export default Navbar;
