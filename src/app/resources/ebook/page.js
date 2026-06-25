"use client";
import React, { useEffect, useState } from "react";
const ebookbanner =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/ebookbanner.webp";
import WhatsApp from "@/app/components/WhatsApp";
import Image from "next/image";
// const python = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/python.webp";
// const sap = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/sap.webp";
// const auto_cad = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/auto_cad.webp";
// const aws_dev = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp";
// const BIM = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/BIM.webp";
// const data_analytics = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_analytics.webp";
// const data_science = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_science.webp";
// const digital_Marketing = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/digital_Marketing.webp";
// const excel_data = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/excel_data.webp";
// const fullstack = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/fullstack.webp";
// const medical_coding = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/medical_coding.webp";
// const multimedia = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/multimedia.webp";
// const revit = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/revit.webp";
// const salesforce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/salesforce.webp";
// const software_tools = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/software_tools.webp";
// const VLSI = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/VLSI.webp";
// const sapmm = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/sap.webp";
// const chart = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/chart.webp";
// const genai = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/ai.webp";
// const cyber = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/shield.webp";

import Ebookfrom from "@/app/forms/Ebookform";
import { RxCross2 } from "react-icons/rx";
const courses = [
  {
    title: "Full Stack Python",
    description: "Master Python, Django, and REST API development.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/python.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/full-stack-python.pdf",
  },
  {
    title: "Full Stack Java",
    description: "Become a Java expert with Spring Boot and Microservices.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/fullstack.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/full-stack-java.pdf",
  },
  {
    title: "Data Science",
    description: "Learn AI, ML, Deep Learning, and Big Data Analytics.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_science.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/data-science.pdf",
  },
  {
    title: "Digital Marketing",
    description: "SEO, Google Ads, Social Media Marketing, and Analytics.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/digital_Marketing.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/digital-marketing.pdf",
  },
  {
    title: "AWS & DevOps",
    description: "Master cloud computing with AWS, Docker, Kubernetes.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/aws-devops.pdf",
  },
  {
    title: "BIM",
    description: "Learn 3D modeling and construction management tools.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/BIM.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/bim.pdf",
  },
  {
    title: "Software Testing",
    description: "Manual & Automation Testing, Selenium, JIRA, API Testing.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/software_tools.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/software-testing.pdf",
  },
  {
    title: "VLSI Design",
    description: "Learn ASIC, FPGA, and semiconductor design methodologies.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/VLSI.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/vlsi-design.pdf",
  },
  {
    title: "SAP FICO",
    description: "Master SAP Finance & Controlling for business applications.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/sap.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/sap-fico.pdf",
  },
  {
    title: "Salesforce CRM",
    description: "Become a Salesforce admin & developer with Apex & LWC.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/salesforce.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/salesforce-crm.pdf",
  },
  {
    title: "Medical Coding",
    description: "ICD-10, CPT, HCPCS coding for healthcare industry.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/medical_coding.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/medical-coding.pdf",
  },
  {
    title: "Multimedia",
    description: "Learn graphic design, 3D animation, and video editing.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/multimedia.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/multimedia.pdf",
  },
  {
    title: "Advanced Excel",
    description: "Master Excel formulas, Pivot Tables, Macros, and VBA.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/excel_data.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/advanced-excel.pdf",
  },
  {
    title: "AutoCAD",
    description:
      "Master 2D drafting and 3D modeling for architecture, engineering.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/auto_cad.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/autocad.pdf",
  },
  {
    title: "Revit MEP",
    description:
      "Master BIM for architectural, structural, and MEP design and documentation.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/revit.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/revit-mep.pdf",
  },
  {
    title: "Data Analytics",
    description:
      "Data insights through analysis & visualization, Analyze data for key findings.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_analytics.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/data-analytics.pdf",
  },
  {
    title: "Sap MM",
    description:
      "Optimize procurement using AI-integrated SAP MM processes efficiently. ",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/sap.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/sapmm.pdf",
  },
  {
    title: "Cyber Security",
    description:
      "Become an expert in AI-driven threat detection and response strategies.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/shield.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/cybersecurity.pdf",
  },
  {
    title: "Generative AI",
    description:
      "Implement and develop AI-based personalized learning systems.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/ai.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/genai.pdf",
  },
  {
    title: "Business Analytics",
    description:
      "Learn prescriptive analytics to optimize operational strategies.",
    buttonText: "Download",
    icon: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/chart.webp",
    ebookurl:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/ebook/business.pdf",
  },
];
const metadata = {
  title: "Free Software courses Training eBooks – Teks Academy",
  description:
    "Download free eBooks & resources for software training at Teks Academy. Boost your skills!",
};
const Ebook = () => {
  const closePopup = () => {
    setSelectedCard(null);
  };
  const [selectedCard, setSelectedCard] = useState(null);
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
  return (
    <>
      <div className="main_container">
        {/* <div className="3xl:text-[2.5rem] 2xl:text-[2rem] xl:text-[1.8rem] lg:text-[1.6rem] text-[1.4rem] font-bold text-center my-4">
      <span className="inline-block border-b-2 border-[#2A619D] text-[#2A619D] px-2">
            E-Book
          </span> */}
        {/* </div> */}
        <div className="flex justify-center items-center w-full">
          <div className="relative w-fit flex flex-col mt-2 lg:mt-5">
            <div className="font-semibold text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
              <h1 className="text-[#2A619D]">E-Book</h1>
            </div>
            <svg
              className="absolute top-8 lg:top-10 w-full h-auto " // Increased width and height
              viewBox="0 0 110 12"
            >
              <path
                d="M0 10 Q80 -2 190 27"
                stroke="orangered"
                strokeWidth="1.3"
                fill="transparent"
                strokeLinecap="square"
              />
            </svg>
          </div>
        </div>

        {/* 1st section */}
        <div className="flex flex-col xl:flex-row justify-center gap-6 xl:gap-12 px-6 lg:px-16 py-8 xl:py-12">
          <div className="relative w-full max-w-lg ">
             <Image
              src={ebookbanner}
              alt="Ebook Preview image"
              className="w-full h-auto"
              width={500}
              height={500}
            />
          </div>
          <div className="text-black max-w-lg">
            <h4 className="text-[16px] font-semibold text-[#2a619d] ">
              Best E-Books
            </h4>
            <h2 className="sm:text-2xl text-2xl font-bold py-2">
              Improve learning with Comprehensive E-Books
            </h2>
            <div className="text-gray-600 mt-2 text-justify text-sm sm:text-base">
              Hey techies, are you tired of purchasing books from stores? No
              worries, Teks Academy's eBooks on advanced technologies and job
              ready skills will help you. If you are looking for the best Full
              Stack Python, Full Stack Java, Data Science, or AWS & DevOps
              courses and related course content our eBooks are the best
              resource. They provide structured, step-by-step guidance for both
              beginners and professionals. With over 30+ courses ranging from
              cloud computing to machine learning, each eBook is packed with
              hands-on exercises, real-world projects, and expert insights to
              help you stay ahead in the tech industry.
            </div>
            <div className="grid grid-cols-2 gap-6 mt-6">
              <div>
                <div className="text-2xl font-bold">
                  160<span className="text-blue-700">+</span>
                </div>
                <div className="text-gray-600 text-sm">Pages</div>
              </div>
              <div>
                <div className="text-2xl font-bold">
                  36<span className="text-blue-700">+</span>
                </div>
                <div className="text-gray-600 text-sm">Chapters</div>
              </div>
              <div>
                <div className="text-2xl font-bold">
                  15<span className="text-blue-700">+</span>
                </div>
                <div className="text-gray-600 text-sm">Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold">
                  10<span className="text-blue-700">+</span>
                </div>
                <div className="text-gray-600 text-sm">Case Studies</div>
              </div>
            </div>
            {/* <button className="mt-6 px-6 py-3 bg-[#2a619d] hover:bg-[#2d5d91] text-white rounded-full text-sm font-semibold shadow-lg">
            Download eBook
          </button> */}
          </div>
        </div>
        {/* 2nd section */}
        <div className="w-full pb-12">
          <div className=" px-6 sm:px-10 md:px-4 lg:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4 2xl:gap-8 3xl:gap-14 2xl:px-24 3xl:px-36">
            {courses.map((course, index) => (
              <div
                key={index}
                className="bg-[#DFF6F4] h-56 md:h-60 2xl:h-64 3xl:h-72 rounded-lg shadow-lg p-2 text-center cursor-pointer hover:scale-105 transition flex flex-col"
                onClick={() => setSelectedCard(course)}
              >
                <div className="h-2/5 flex items-center justify-center">
                  <div className=" p-3 md:p-4 h-20 w-20 md:h-[72px] md:w-[72px] lg:h-20 lg:w-20 3xl:h-[86px] 3xl:w-[86px] mx-auto flex items-center justify-center bg-white rounded-full text-3xl">
                    <Image
                      src={course.icon}
                      alt="courses"
                      width={60}
                      height={60}
                    />
                  </div>
                </div>
                <div className=" h-3/5 p-1.5 3xl:py-1 w-full flex justify-center items-center">
                  <div className="bg-white h-full w-full text-left p-3 flex-grow flex flex-col justify-between">
                    <div className="flex flex-col justify-between 3xl:gap-y-1.5">
                      <h3 className="text-sm lg:text-base xl:text-lg 3xl:text-xl font-bold text-blue-950">
                        {course.title}
                      </h3>
                      <div className="text-gray-500 text-[10px] 3xl:text-[0.9rem]">
                        {course.description}
                      </div>
                    </div>
                    <button className="p-1.5 px-4 border text-sm border-red-400 text-[#FE543D] rounded-lg hover:bg-red-100 self-start">
                      {course.buttonText}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Popup Modal */}
          {selectedCard && (
           
                
                  <Ebookfrom
                    course={selectedCard.title}
                    downloadLink={selectedCard.ebookurl}
                    closePopup={closePopup}
                  />
            
          )}
        </div>
      </div>
      {/* 3rd section */}
      <WhatsApp />
    </>
  );
};
export default Ebook;