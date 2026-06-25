"use client";
import { useState } from "react";
const vector =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/vector.webp";
const popular_course_card =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/popular_course_card.webp";
const IIT_Logo_navbar ="/patna/IIT.png";

  // "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/IIT_Logo_navbar.webp";
const teksacademy =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy.webp";
import Image from "next/image";
const microsoft =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/company_names/microsoft.webp";

const fullstackpython =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/fullstackpython.webp";
const fullstackjava =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/fullstackjava.webp";
const datascience =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/datascience.webp";
const digitalmarketing =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/digitalmarketing.webp";
const awsdevops =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/awsdevops.webp";
const bim =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/bim.webp";
const testingtools =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/testingtools.webp";
const vlsi =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/vlsi.webp";
const sapfico =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/sapfico.webp";
const salesforce =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/salesforce.webp";
const medicalcoding =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/medicalcoding.webp";
const multimedia =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/multimedia.webp";
const advancedexcel =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/advanceexcel.webp";
const blue =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/blue.webp";
const blue1 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/blue1.webp";
const blue2 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/blue2.webp";
const blue3 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/blue3.webp";
const blue4 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/blue4.webp";
const iitcardimg =
  "/patna/iitbg.jpg";
const iitcardimg2 =
  "/patna/iitbg.jpg";
import CourseForm from "../forms/courseform";
import { RxCross2 } from "react-icons/rx";
import { useRouter } from "next/navigation";
import Link from "next/link";
const tabs = [
  { id: "allprogrammes", label: "All Courses" },
  { id: "postgraduation", label: "TIH-IIT Certification Program " },
  { id: "advancedcertification", label: "Employment Program" },
];
const popularCourse = [
  // python
  {
    id: "best-full-stack-python-development-course-training-institute",
    certification: " Full-Stack Python",
    coursename: "Full-Stack-Python",
    certification_data:
      "Crack Python with Django, Flask, React, and MySQL to build powerful and robust web applications. Get an exclusive opportunity to learn from decades of industry-experienced faculty. ",
    href: "/courses/best-full-stack-python-development-course-training-institute",
    cardimg: blue1,
    alt_cardimg: "Full-Stack-Python course image",
    logo: teksacademy,
    alt_logo: "teksacademy logo",
  },
  {
    // java
    id: "best-full-stack-java-development-course-training-institute",
    certification: "Full-Stack Java",
    coursename: "Full-Stack-Java",
    certification_data:
      "Gain expertise in Core Java, Spring Boot, Hibernate, SQL, and REST APIs to build enterprise-level apps. Teks guides you toward high-demand roles like Java Developer and DevOps Engineer. ",
    href: "/courses/best-full-stack-java-development-course-training-institute",
    cardimg: blue4,
    alt_cardimg: "Full-Stack-Java course image",
    logo: teksacademy,
    alt_logo: "teksacademy logo",
  },
  // Data Science
  {
    id: "best-data-science-course-training-institute",
    certification: "Data Science ",
    coursename: "Data-Science",
    certification_data:
      "Learn most simplified and Avanced data science with AI, Machine Learning, Python, Deep Learning, and Big Data to solve real-world challenges. Let’s step into the future of data innovations.",
    href: "/courses/best-data-science-course-training-institute",
    cardimg: blue,
    alt_cardimg: "Data-Science course image",
    logo: teksacademy,
    alt_logo: "teksacademy logo",
  },
  {
    id: 4,
    cardimg: blue4,
    logo: teksacademy,
    certification: " Digital Marketing ",
    coursename: "Digital-Marketing",
    certification_data:
      "Become a digital marketer with advanced SEO techniques, high-impact Google Ads strategies, dynamic social media management, data-driven content strategy, and in-depth marketing analytics. ",
    href: "/courses/best-digital-marketing-course-training-institute",
    logo: teksacademy,
    alt_cardimg: "Digital Marketing course image ",
    alt_logo: "teksacademy logo",
  },
  {
    id: 5,
    cardimg: iitcardimg,
    logo: IIT_Logo_navbar,
    certification: " Data Science",
    coursename: "Data-Science",
    certification_data:
      "Experience the most streamlined approach to Data Science! Learn cutting-edge skills in AI-ML, Python-Deep Learning, and Big Data to solve real-world challenges and drive the future of data revolution.  ",
    href: "/courses/best-data-science-course-training-institute",
    alt_cardimg: "Data-Science course image-IIT Guwahati ",
    alt_logo: "IIT Guwahati logo",
  },
  {
    id: 6,
    cardimg: iitcardimg2,
    logo: IIT_Logo_navbar,
    certification: " AWS and DevOps",
    coursename: "DevOps-Course-IIT Guwahati ",
    certification_data:
      " Master leading AWS Cloud Solutions, end-to-end CI/CD Pipelines, Docker Containerization, Kubernetes Orchestration, and Advanced Infrastructure Automation to build scalable, cloud-native systems.",
    href: "/courses/best-awsplusdevops-course-training-institute",
    alt_cardimg: " DevOps Course course image",
    alt_logo: "IIT Guwahati logo",
  },
  {
    id: 7,
    cardimg: iitcardimg,
    logo: IIT_Logo_navbar,
    certification: "BIM ",
    coursename: " Building-Information-Modeling ",
    certification_data:
      " Learn Building Information Modeling (BIM) under guidance of most experienced trainers in AutoCAD, Revit, 3D Visualization, and Construction Technology. Join the best BIM Course!",
    href: "/courses/best-bim-building-information-modeling-course-training-institute",
    alt_cardimg: "BIM course image-IIT Guwahati ",
    alt_logo: "IIT Guwahati logo",
  },
  {
    id: 9,
    cardimg: iitcardimg2,
    logo: IIT_Logo_navbar,
    certification: " Digital Marketing",
    coursename: "Digital-Marketing",
    certification_data:
      "This course makes you a pro in SEO, Google Ads, social media, content strategy, and analytics to craft impactful digital campaigns. It combines creativity, automation, and AI tools in modern marketing. ",
    href: "/courses/best-digital-marketing-course-training-institute",
    alt_cardimg: "Digital Marketing course image-IIT Guwahati ",
    alt_logo: "IIT Guwahati logo",
  },
];
const postgraduation = [
  {
    id: 1,
    cardimg: iitcardimg,
    alt_cardimg: "Full-Stack Python course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: " Full-Stack Python ",
    coursename: "Full-Stack-Python",
    certification_data:
      "Learn full-stack Python development with advanced technologies like Django, Flask, React, and MySQL to build dynamic, real-world web apps. Experience IIT curriculum and training. ",
    href: "/courses/best-full-stack-python-development-course-training-institute",
  },
  {
    id: 2,
    cardimg: iitcardimg2,
    alt_cardimg: "Full-Stack-Java course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: "Full-Stack Java ",
    coursename: "Full-Stack-Java",
    certification_data:
      "Launch your tech career with Core Java, Spring Boot, APIs, React, DevOps, and databases through real-world projects guided by industry experts. Also gain hands-on experience, IIT credibility, and job-ready skills.",
    href: "/courses/best-full-stack-java-development-course-training-institute",
  },
  {
    id: 3,
    cardimg: iitcardimg,
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    alt_cardimg: "Data-Science course image",
    certification: "Advanced Data Science",
    coursename: "Data-Science",
    certification_data:
      "Experience the most streamlined approach to Data Science! Learn cutting-edge skills in AI-ML, Python-Deep Learning, and Big Data to solve real-world challenges and drive the future of data revolution.  ",
    href: "/courses/best-data-science-course-training-institute",
  },
  {
    id: 4,
    cardimg: iitcardimg2,
    alt_cardimg: "Digital Marketing course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: "Digital Marketing",
    coursename: "Digital-Marketing",
    certification_data:
      "This course makes you a pro in SEO, Google Ads, social media, content strategy, and analytics to craft impactful digital campaigns. It combines creativity, automation, and AI tools in modern marketing.",
    href: "/courses/best-digital-marketing-course-training-institute",
  },
  {
    id: 5,
    cardimg: iitcardimg,
    alt_cardimg: "AWS and DevOps course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: " AWS and DevOps ",
    coursename: "AWS-and-DevOps",
    certification_data:
      "Master leading AWS Cloud Solutions, end-to-end CI/CD Pipelines, Docker Containerization, Kubernetes Orchestration, and Advanced Infrastructure Automation to build scalable, cloud-native systems.  ",
    href: "/courses/best-awsplusdevops-course-training-institute",
  },

  {
    id: 6,
    cardimg: iitcardimg2,
    alt_cardimg: "Building-Information-Modeling course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: " BIM",
    coursename: "Building-Information-Modeling",
    certification_data:
      "Learn Building Information Modeling (BIM) under guidance of most experienced trainers in AutoCAD, Revit, 3D Visualization, and Construction Technology. Join the best BIM Course!",
    href: "/courses/best-bim-building-information-modeling-course-training-institute",
  },
  {
    id: 7,
    cardimg: iitcardimg,
    alt_cardimg: "Multimedia-&-Animation course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: "Multimedia  ",
    coursename: "Multimedia-&-Animation",
    certification_data:
      "Turn your passion into a profession with mesmerizing Multimedia Training in Hyderabad. Expertise in graphic design, video editing, 3D animation, and VFX.",
    href: "/courses/best-multimedia-course-training-institute",
  },
  {
    // data analytics
    id: 8,
    cardimg: iitcardimg2,
    alt_cardimg: "Data Analytics course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: " Data Analytics",
    coursename: "Data-Analytics",
    certification_data:
      "Learn Python, SQL, Power BI, and Machine Learning for data-driven decision-making. Master data visualization, predictive analytics, and real-world projects to boost your Data Analytics career.",
    href: "/courses/best-data-analytics-course-training-institute",
  },
];
const advancedcertification = [
  {
    id: 1,
    cardimg: blue3,
    alt_cardimg: "Full-Stack-Python course image",
    logo: teksacademy,
    alt_logo: "teksacademy logo",
    certification: "Full-Stack Python",
    coursename: "Full-Stack-Python",
    certification_data:
      "Crack Python with Django, Flask, React, and MySQL to build powerful and robust web applications. Get an exclusive opportunity to learn from decades of industry-experienced faculty.",
    href: "/courses/best-full-stack-python-development-course-training-institute",
  },
  {
    id: 2,
    cardimg: blue,
    alt_cardimg: "Full-Stack-Java course image",
    alt_logo: "teksacademy logo",
    logo: teksacademy,
    certification: "Full Stack Java ",
    coursename: "Full-Stack-Java",
    certification_data:
      "Gain expertise in Core Java, Spring Boot, Hibernate, SQL, and REST APIs to build enterprise-level apps. Teks guides you toward high-demand roles like Java Developer and DevOps Engineer. ",
    href: "/courses/best-full-stack-java-development-course-training-institute",
  },
  {
    id: 3,
    cardimg: blue1,
    alt_cardimg: "Data-Science course image",
    logo: teksacademy,
    alt_logo: "teksacademy logo",
    certification: " Data Science ",
    coursename: "Data-Science",
    certification_data:
      "Learn most simplified and Avanced data science with AI, Machine Learning, Python, Deep Learning, and Big Data to solve real-world challenges. Let’s step into the future of data innovations.",
    href: "/courses/best-data-science-course-training-institute",
  },
  {
    id: 4,
    cardimg: blue4,
    alt_cardimg: "Digital-Marketing course image",
    alt_logo: "teksacademy logo",
    logo: teksacademy,
    certification: " Digital Marketing ",
    coursename: "Digital-Marketing",
    certification_data:
      "Become a digital marketer with advanced SEO techniques, high-impact Google Ads strategies, dynamic social media management, data-driven content strategy, and in-depth marketing analytics. ",
    href: "/courses/best-digital-marketing-course-training-institute",
  },
  {
    id: 5,
    cardimg: blue2,
    alt_cardimg: "AWS-and-DevOps course image",
    alt_logo: "teksacademy logo",
    logo: teksacademy,
    certification: "AWS and DevOps",
    coursename: "AWS-and-DevOps",
    certification_data:
      "Explore the power of AWS, CI/CD, Docker, Kubernetes, and Automation to build resilient, cloud-native systems. Gain practical expertise in DevOps tools and practices and build futuristic skills.",
    href: "/courses/best-awsplusdevops-course-training-institute",
    href: "/courses/best-vlsi-course-training-institute-hyderabad",
  },
  {
    id: 6,
    cardimg: blue4,
    alt_cardimg: "VLSI-Course course image",
    alt_logo: "teksacademy logo",
    logo: teksacademy,
    certification: "VLSI ",
    coursename: "VLSI-Course",
    certification_data:
      " Master best VLSI training with practical training in HDL, FPGA, ASIC design, and verification. Semiconductor technology awaits! Secure jobs in electronics and chip design industry.",
    href: "/courses/best-vlsi-course-training-institute-hyderabad",
  },
  {
    id: 7,
    cardimg: blue,
    alt_cardimg: "Building-Information-Modeling course image",
    alt_logo: "teksacademy logo",
    logo: teksacademy,
    certification: "BIM ",
    coursename: "Building-Information-Modeling",
    certification_data:
      " Learn Building Information Modeling (BIM) under guidance of most experienced trainers in AutoCAD, Revit, 3D Visualization, and Construction Technology. Join the best BIM Course!",
    href: "/courses/best-bim-building-information-modeling-course-training-institute",
  },
  {
    id: 8,
    cardimg: blue4,
    alt_cardimg: "Software-Testing-Tools course image",
    logo: teksacademy,
    alt_logo: "teksacademy logo",
    certification: "Testing Tools ",
    coursename: "Software-Testing-Tools",
    certification_data:
      " Become an expert in Manual & Automation Testing with industry-leading tools- Selenium, JIRA, LoadRunner, and QTP. Work on real-time QA and software testing projects",
    href: "/courses/best-testingtools-course-training-institute",
  },
];
export default function PopularCourses() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("allprogrammes");
  const [isCourseFormOpen, setIsCourseFormOpen] = useState();
  const openCourseForm = (id) => {
    setIsCourseFormOpen(id);
  };
  const closeCourseForm = () => {
    setIsCourseFormOpen(null);
  };
  return (
    <>
      <div className="main_container py-2 lg:py-4 xl:py-6 2xl:py-8 3xl:py-10">
        <div className="w-full 2xl:w-[96%] 3xl:w-[86%] mx-auto flex flex-col gap-y-4 lg:gap-y-6 xl:gap-y-8 2xl:gap-y-10">
          <div className={`flex flex-col items-center`}>
            {/* Heading */}
            <div className="2xl:mb-4 sm:text-md md:text-md flex flex-col items-center">
              <div className="relative px-2 flex flex-col items-center">
                <div className=" font-semibold text-[1rem]  lg:text-[1.5rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[28px] tracking-[-0.014em] flex justify-center">
                  <span className="text-[#2A619D]">Popular &nbsp;</span>
                  <span className="">Courses</span>
                </div>
                <svg
                  className="absolute top-5 3xl:top-6 w-full h-auto" // Increased width and height
                  viewBox="0 0 110 12"
                >
                  <path
                    d="M0 10 Q80 -4 190 27"
                    stroke="orangered"
                    strokeWidth="0.5"
                    fill="transparent"
                    strokeLinecap="square"
                  />
                </svg>
              </div>
            </div>
          </div>
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 lg:gap-[3rem] 3xl:gap-[4rem]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`h-8 w-36 2xl:w-[12rem] 2xl:h-9 3xl:h-11 3xl:w-[14rem]  rounded-lg font-normal text-[0.8rem] 2xl:text-[1rem] 3xl:text-[1.2rem] shadow-md transition ${
                  activeTab === tab.id
                    ? "bg-[#2a619d] text-white"
                    : "bg-white text-[#2a619d] hover:bg-[#2a619d] border-[#2a619d] border hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {/* first tab */}
          {activeTab === "allprogrammes" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 md:gap-4 lg:gap-10 xl:gap-6 2xl:gap-9 3xl:gap-12 4xl:gap-16 px-12 sm:px-2 lg:px-14 xl:px-0">
              {popularCourse.map((card) => (
                <div
                  key={card.id}
                  className="border flex flex-col rounded-2xl shadow-lg h-72 lg:h-96 xl:h-[320px] 2xl:h-96 3xl:h-[420px] cursor-pointer"
                  // onClick={(e) => {
                  //   if (!e.target.closest("button") && !e.target.closest("a")) {
                  //     router.push(card.href);
                  //   }
                  // }}
                >
                  <div className="relative h-[45%] w-full">
                    <Image
                      width={600}
                      height={800}
                      src={card.cardimg}
                      alt={card.alt_cardimg}
                      className="w-full max-w-sm h-full rounded-t-lg"
                    />
                    <div className="absolute rounded-md lg:rounded-lg w-[70%] h-10 lg:h-11 xl:h-12 shadow-md flex justify-center items-center bottom-0 left-1/2 bg-white translate-y-1/2 -translate-x-1/2">
                      <Image
                        width={350}
                        height={450}
                        src={card.logo}
                        alt={card.alt_logo}
                        className="w-[86%] h-7 lg:h-8 xl:h-9"
                      />
                    </div>
                  </div>
                  <div className="flex h-[48%] p-2 md:p-3 lg:p-4 2xl:px-6 flex-col justify-between mt-4 2xl:mt-6">
                    <div className="font-semibold pr-2 text-[0.7rem] lg:text-[1rem] xl:text-[14px] 2xl:text-[18px] 3xl:text-[1.34rem]">
                      {card.certification}
                    </div>
                    <div className="font-normal text-[8px] lg:text-[10px] xl:text-[9px] 2xl:text-[10px] 3xl:text-[11px] ">
                      {card.certification_data}
                    </div>
                    <div className="flex justify-between w-full">
                      <div>
                        <button
                          onClick={() => openCourseForm(card.id)}
                          className="text-[11px] lg:text-sm xl:text-xs px-2 py-[6px] xl:px-[8px] 2xl:px-5 2xl:py-2 3xl:text-sm lg:px-5 rounded-md shadow-md transition bg-[#2A619D] text-[#fff] hover:bg-[#fff] border-[#2A619D] border hover:text-[#2A619D]"
                        >
                          {card.enq} Enquiry&nbsp;Now
                        </button>
                        {isCourseFormOpen === card.id && (
                          <div className="fixed inset-0 flex items-center z-50 justify-center bg-black bg-opacity-50">
                            <div className="bg-white p-2 rounded-lg shadow-lg w-96">
                              <div className="mt-3">
                                <div className="flex justify-between px-4">
                                  <div className="text-md font-semibold align-center">
                                    Enquiry Form
                                  </div>
                                  <div className="mb-3">
                                    <button
                                      className=" px-2 py-2 bg-gray-400 text-white rounded-lg hover:bg-[#d3afaa]"
                                      onClick={() => setIsCourseFormOpen(null)}
                                    >
                                      <RxCross2 />
                                    </button>
                                  </div>
                                </div>
                                <CourseForm course={card.coursename} />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <Link
                        href={card.href}
                        className="text-[11px] lg:text-sm xl:text-xs px-2 py-[6px] xl:px-[8px] 2xl:px-5 2xl:py-2 3xl:text-sm lg:px-5 rounded-md shadow-md transition bg-white text-[#FE543D] hover:bg-[#FE543D] border-[#FE543D] border hover:text-white"
                      >
                        Know&nbsp;More
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {activeTab === "postgraduation" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 md:gap-4 lg:gap-10 xl:gap-3 2xl:gap-9 3xl:gap-12 4xl:gap-14 px-12 sm:px-2 lg:px-14 xl:px-0">
              {postgraduation.map((card) => (
                <div
                  key={card.id}
                  className="border flex flex-col rounded-2xl shadow-lg h-72 lg:h-96 xl:h-[320px] 2xl:h-96 3xl:h-[420px] cursor-pointer"
                  // onClick={(e) => {
                  //   if (!e.target.closest("button") && !e.target.closest("a")) {
                  //     router.push(card.href);
                  //   }
                  // }}
                >
                  <div className="relative h-[45%] w-full">
                    <Image
                      width={600}
                      height={800}
                      src={card.cardimg}
                      alt={card.alt_cardimg}
                      className="w-full max-w-sm h-full rounded-t-lg"
                    />
                    <div className="absolute rounded-md lg:rounded-xl w-[70%] h-10 lg:h-11 xl:h-12 2xl:h-14 shadow-md flex justify-center items-center bottom-0 left-1/2 bg-white translate-y-1/2 -translate-x-1/2">
                      <Image
                        width={350}
                        height={450}
                        src={card.logo}
                        alt={card.alt_logo}
                        className="w-10/12 h-7 lg:h-8 xl:h-9 2xl:h-10"
                      />
                    </div>
                  </div>

                  <div className="flex h-[48%] p-2 md:p-3 lg:p-4 2xl:px-6 flex-col justify-between mt-4 2xl:mt-6">
                    <div className="font-semibold pr-2 text-[0.7rem] lg:text-[1rem] xl:text-[14px] 2xl:text-[18px] 3xl:text-[1.34rem]">
                      {card.certification}
                    </div>
                    <div className="font-normal text-[8px] lg:text-[10px] xl:text-[9px] 2xl:text-[10px] 3xl:text-[11px]">
                      {card.certification_data}
                    </div>
                    <div className="flex justify-between w-full">
                      <div>
                        <button
                          onClick={() => openCourseForm(card.id)}
                          className="text-[11px] lg:text-sm xl:text-xs px-2 py-[6px] xl:px-[8px] 2xl:px-5 2xl:py-2 3xl:text-sm lg:px-5 rounded-md shadow-md transition bg-[#2A619D] text-[#fff] hover:bg-[#fff] border-[#2A619D] border hover:text-[#2A619D]"
                        >
                          {card.enq} Enquiry&nbsp;Now
                        </button>
                        {isCourseFormOpen === card.id && (
                          <div className="fixed inset-0 flex items-center z-50 justify-center bg-black bg-opacity-50">
                            <div className="bg-white p-2 rounded-lg shadow-lg w-96">
                              <div className="mt-3">
                                <div className="flex justify-between px-4">
                                  <div className="text-md font-semibold align-center">
                                    Enquiry Form
                                  </div>
                                  <div className="mb-3">
                                    <button
                                      className=" px-2 py-2 bg-gray-400 text-white rounded-lg hover:bg-[#d3afaa]"
                                      onClick={() => setIsCourseFormOpen(null)}
                                    >
                                      <RxCross2 />
                                    </button>
                                  </div>
                                </div>
                                <CourseForm course={card.coursename} />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <Link
                        href={card.href}
                        className="text-[11px] lg:text-sm xl:text-xs px-2 py-[6px] xl:px-[8px] 2xl:px-5 2xl:py-2 3xl:text-sm lg:px-5 rounded-md shadow-md transition bg-white text-[#FE543D] hover:bg-[#FE543D] border-[#FE543D] border hover:text-white"
                      >
                        Know&nbsp;More
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {activeTab === "advancedcertification" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 md:gap-4 lg:gap-10 xl:gap-3 2xl:gap-9 3xl:gap-12 4xl:gap-14 px-12 sm:px-2 lg:px-14 xl:px-0">
              {advancedcertification.map((card) => (
                <div
                  key={card.id}
                  className="border flex flex-col rounded-2xl shadow-lg h-72 lg:h-96 xl:h-[320px] 2xl:h-96 3xl:h-[420px] cursor-pointer"
                  // onClick={(e) => {
                   
                  //   if (!e.target.closest("button") && !e.target.closest("a")) {
                  //     router.push(card.href);
                  //   }
                  // }}
                >
                  <div className="relative h-[45%] w-full">
                    <Image
                      width={600}
                      height={800}
                      src={card.cardimg}
                      alt={card.alt_cardimg}
                      className="w-full max-w-sm h-full rounded-t-lg"
                    />
                    <div className="absolute rounded-md lg:rounded-lg w-[56%] h-10 lg:h-11 xl:h-12 shadow-md flex justify-center items-center bottom-0 left-1/2 bg-white translate-y-1/2 -translate-x-1/2">
                      <Image
                        width={350}
                        height={450}
                        src={card.logo}
                        alt={card.alt_logo}
                        className="w-10/12"
                      />
                    </div>
                  </div>
                  <div className="flex h-[48%] p-2 md:p-3 lg:p-4 2xl:px-6 flex-col justify-between mt-4 2xl:mt-6">
                    <div className="font-semibold pr-2 text-[0.7rem] lg:text-[1rem] xl:text-[14px] 2xl:text-[18px] 3xl:text-[1.34rem]">
                      {card.certification}
                    </div>
                    <div className="font-normal text-[8px] lg:text-[10px] xl:text-[9px] 2xl:text-[10px] 3xl:text-[11px]">
                      {card.certification_data}
                    </div>
                    <div className="flex justify-between w-full">
                      <div>
                        <button
                          onClick={() => openCourseForm(card.id)}
                          className="text-[11px] lg:text-sm xl:text-xs px-2 py-[6px] xl:px-[8px] 2xl:px-5 2xl:py-2 3xl:text-sm lg:px-5 rounded-md shadow-md transition bg-[#2A619D] text-[#fff] hover:bg-[#fff] border-[#2A619D] border hover:text-[#2A619D]"
                        >
                          {card.enq} Enquiry&nbsp;Now
                        </button>
                        {isCourseFormOpen === card.id && (
                          <div className="fixed inset-0 flex items-center z-50 justify-center bg-black bg-opacity-50">
                            <div className="bg-white p-2 rounded-lg shadow-lg w-96">
                              <div className="mt-3">
                                <div className="flex justify-between px-4">
                                  <div className="text-md font-semibold align-center">
                                    Enquiry Form
                                  </div>
                                  <div className="mb-3">
                                    <button
                                      className=" px-2 py-2 bg-gray-400 text-white rounded-lg hover:bg-[#d3afaa]"
                                      onClick={() => setIsCourseFormOpen(null)}
                                    >
                                      <RxCross2 />
                                    </button>
                                  </div>
                                </div>
                                <CourseForm course={card.coursename} />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <Link
                        href={card.href}
                        className="text-[11px] lg:text-sm xl:text-xs px-2 py-[6px] xl:px-[8px] 2xl:px-5 2xl:py-2 3xl:text-sm lg:px-5 rounded-md shadow-md transition bg-white text-[#FE543D] hover:bg-[#FE543D] border-[#FE543D] border hover:text-white"
                      >
                        Know&nbsp;More
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="text-center pb-4">
            <button className="min-h-[48px] w-36 2xl:w-[12rem] 2xl:h-9 3xl:h-11 3xl:w-[14rem] rounded-[6px] font-normal text-[0.8rem] 2xl:text-[1rem] 3xl:text-[1.2rem] shadow-md transition bg-transparent text-[#2A619D] hover:bg-[#2A619D] border-[#2A619D] border-[0.5px] hover:text-white">
              <Link href="/course">View all Courses</Link>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
