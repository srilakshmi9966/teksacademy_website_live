import Coursecard from "./Coursecard";
// import "../componentsCss/courselist.css"

import { useState } from "react";

import Image from "next/image";
const teksacademy = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy.webp";
const IIT_Logo_navbar = "/patna/IIT.png";

const fullstackpython = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/fullstackpython.webp";
const fullstackjava = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/fullstackjava.webp";
const datascience = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/datascience.webp";
const digitalmarketing = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/digitalmarketing.webp";
const awsdevops = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/awsdevops.webp";
const bim = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/bim.webp";
const testingtools = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/testingtools.webp";
const vlsi = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/vlsi.webp";
const sapfico = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/sapfico.webp";
const salesforce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/salesforce.webp";
const medicalcoding = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/medicalcoding.webp";
const multimedia = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/multimedia.webp";
const advancedexcel = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/advanceexcel.webp";
const blue = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/blue.webp";
const blue1 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/blue1.webp";
const blue2 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/blue2.webp";
const blue3 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/blue3.webp";
const blue4 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/blue4.webp";
const iitcardimg = "/patna/iitbg.jpg";
import { useRouter } from "next/navigation";
import CourseForm from "../forms/courseform";
import { RxCross2 } from "react-icons/rx";
import Ebookfrom from "../forms/Ebookform";
import Link from "next/link";
const tabs = [
  { id: "advancedcertification", label: "Employment Program" },
  { id: "postgraduation", label: "IIT Certification Program" },
];



const coursedata = [
  // python
  {
    id: "best-full-stack-python-development-course-training-institute",
    certification: " Full Stack Python ",
    coursename: " Full-Stack-Python",
    certification_data:
      "The best full stack developer training makes you a pro in Python, Django, Flask, React, and MySQL. This advanced certification course covers all the modern tools that help in coding.",
    href: "/courses/best-full-stack-python-development-course-training-institute",
    cardimg: blue1,
    alt_cardimg: "Full-Stack-Python",
    enq: "Enquiry Now",
  },
  {
    // java
    id: "best-full-stack-java-development-course-training-institute",
    certification: " Full Stack Java ",
    coursename: "Full-Stack-Java",
    certification_data:
      "Become a full stack Java developer by mastering Java, Spring Boot, Angular, React, and SQL to build dynamic web applications. Let's Conquer Front-end and Back-end with ease.",
    href: "/courses/best-full-stack-java-development-course-training-institute",
    cardimg: blue4,
    alt_cardimg: " Full Stack Java ",
    enq: "Enquiry Now",
  },
  // Data Science
  {
    id: "best-data-science-course-training-institute",
    certification: " Data Science ",
    coursename: "Data-Science",
    certification_data:
      "Boost your career with AI, ML, Python, Deep Learning, and Big Data under the expert guidance. Gain hands-on experience and industry-relevant skills for top Data Science jobs",
    href: "/courses/best-data-science-course-training-institute",
    cardimg: blue,
    alt_cardimg: " Data Science ",

    enq: "Enquiry Now",
  },
  // AWS & DevOps
  {
    id: "best-awsplusdevops-course-training-institute",
    certification: " AWS & DevOps",
    coursename: "AWS-&-DevOps",
    certification_data:
      "The AWS & DevOps training in Hyderabad, helps in learning Cloud Computing, CI/CD, Docker, Kubernetes, and Automation from leading software training institute",
    href: "/courses/best-awsplusdevops-course-training-institute",
    cardimg: blue3,
    alt_cardimg: "AWS-&-DevOps",

    enq: "Enquiry Now",
  },
  // digital marketing
  {
    id: "best-digital-marketing-course-training-institute",
    certification: " Digital Marketing ",
    coursename: "Digital-Marketing",
    certification_data:
      "Expertise in SEO, Google Ads, social media, Content Marketing, and AI tools with our excellent digital marketing course. Get 100% placement assistance for aspiring marketers.",
    href: "/courses/best-digital-marketing-course-training-institute",
    cardimg: blue4,
    alt_cardimg: "Digital-Marketing",

    enq: "Enquiry Now",
  },
  {
    // data analytics
    id: "best-data-analytics-course-training-institute",
    certification: "Data Analytics  ",
    coursename: "Data-Analytics",
    certification_data: "Learn Python, SQL, Power BI, and Machine Learning for data-driven decision-making. Master data visualization, predictive analytics, and real-world projects to boost your Data Analytics career.",
    href: "/courses/best-data-analytics-course-training-institute",
    cardimg: blue,
    alt_cardimg: "Data Analytics ",

    enq: "Enquiry Now",

  },
  // salesforce
  {
    id: "best-salesforce-admin-development-course-training-institute",
    certification: " Salesforce  ",
    coursename: "Salesforce-Course",
    certification_data:
      "The course covers CRM fundamentals, automation, and data management using the latest Salesforce tools. Offering hands-on training in Salesforce Administration, Apex, Lightning, and Integration techniques. ",
    href: "/courses/best-salesforce-admin-development-course-training-institute",
    cardimg: blue2,
    alt_cardimg: "Salesforce-Course",

    enq: "Enquiry Now",
  },

  // BIM
  {
    id: "best-bim-building-information-modeling-course-training-institute",
    certification: " BIM",
    coursename: "Building-Information-Modeling",
    certification_data:
      "Learn Building Information Modeling (BIM) under guidance of most experienced trainers in AutoCAD, Revit, 3D Visualization, and Construction Technology. Join the best BIM Course!",
    href: "/courses/best-bim-building-information-modeling-course-training-institute",
    cardimg: blue1,
    alt_cardimg: "Building-Information-Modeling",
    enq: "Enquiry Now",
  },
  // SAP Fico
  {
    id: "best-sap-fico-finance-and-controlling-course-training-institute",
    certification: " SAP FICO ",
    coursename: "SAP-FICO",
    certification_data:
      "Make your career with SAP FICO Training, designed for high-paying jobs in financial accounting and controlling. Learn SAP ERP, ledger management and AI tools.",
    href: "/courses/best-sap-fico-finance-and-controlling-course-training-institute",
    cardimg: blue3,
    alt_cardimg: "SAP-FICO",
    enq: "Enquiry Now",
  },
  // medical coding
  {
    id: "best-medical-coding-course-training-institute",
    certification: "Medical Coding ",
    coursename: "Medical-Coding",
    certification_data:
      "Want to become a certified medical coder? Our best medical coding course at Teks is the right choice. Learn ICD-10, CPT, HCPCS, insurance claims, and more to be a medicoder.",
    href: "/courses/best-medical-coding-course-training-institute",
    cardimg: blue,
    alt_cardimg: "Medical-Coding",
    enq: "Enquiry Now",
  },
  // testing tools
  {
    id: "best-testingtools-course-training-institute",
    certification: " Testing Tools",
    coursename: "Software-Testing-Tools",
    certification_data:
      "Become an expert in Manual & Automation Testing with industry-leading tools- Selenium, JIRA, LoadRunner, and QTP. Work on real-time QA and software testing projects.",
    href: "/courses/best-testingtools-course-training-institute",
    cardimg: blue4,
    alt_cardimg: "Software-Testing-Tools",

    enq: "Enquiry Now",
  },
  // vlsi
  {
    id: "best-vlsi-course-training-institute-hyderabad",
    certification:
      "VLSI ",
    coursename: "VLSI-Course",
    certification_data:
      "Master best VLSI training with practical training in HDL, FPGA, ASIC design, and verification. Semiconductor technology awaits! Secure jobs in electronics and chip design industry.",
    href: "/courses/best-vlsi-course-training-institute-hyderabad",
    cardimg: blue2,
    alt_cardimg: "VLSI-Course",

    enq: "Enquiry Now",
  },
  // multimedia
  {
    id: "best-multimedia-course-training-institute",
    certification: "Multimedia ",
    coursename: "Multimedia-&-Animation",
    certification_data:
      "Turn your passion into a profession with mesmerizing Multimedia Training in Hyderabad. Expertise in graphic design, video editing, 3D animation, and VFX.",
    href: "/courses/best-multimedia-course-training-institute",
    cardimg: blue4,
    alt_cardimg: "Multimedia-&-Animation",

    enq: "Enquiry Now",
  },
  //advanced excel
  {
    id: "best-Advanced-Excel-course-training-institute",
    certification: "Advanced Excel  ",
    coursename: "Advanced-Excel",
    certification_data:
      "Excel with Advanced Excel Training and become proficient in pivot tables, macros, VBA, and data visualization. Gain financial modeling, dashboard creation, and business analytics.",
    href: "courses/best-advance-excel-course-training-institute",
    cardimg: blue2,
    alt_cardimg: "Advanced-Excel",

    enq: "Enquiry Now",
  },


  {
    // autocad
    id: "best-AutoCAD-course-training-institute",
    certification: "AutoCAD",
    certification_data: "With the best AutoCAD training institute, you will become an expert with practical training in architectural drafting, 3D modeling, and automation. Learn industry-standard tools for building designs.",
    href: "/courses/best-autocad-course-training-institute",
    cardimg: blue3,
    alt_cardimg: "AutoCAD",

    enq: "Enquiry Now",

  },
  {
    // revit 
    id: "best-Revit-MEP-course-training-institute",
    certification: " Revit MEP ",
    coursename: " Revit-MEP",
    certification_data: "Master Revit MEP for Mechanical, Electrical, and Plumbing Design by doing hands-on projects. Gain expertise in BIM workflows, 3D modeling, and coordination with the top Revit MEP training.",
    href: "/courses/best-revit-mep-course-training-institute",
    cardimg: blue2,
    alt_cardimg: "Revit-MEP",

    enq: "Enquiry Now",

  },
  {
    // revit 
    id: "best-Bussiness-Analytics-course-training-institute",
    certification: " Business Analytics ",
    coursename: " Bussiness-Analytics",
    certification_data: "Master Excel, SQL, Power BI & data-driven decisions. This analytics program prepares you for analyst roles with hands-on tools and business intelligence techniques.",
    href: "/courses/best-business-analytics-course-training-institute",
    cardimg: blue2,
    alt_cardimg: "Bussiness-Analytics",

    enq: "Enquiry Now",

  },
  {
    // revit 
    id: "best-Generative-AI-course-training-institute",
    certification: " Generative AI ",
    coursename: " Generative-AI",
    certification_data: "Master GenAI tools like ChatGPT, DALL·E & NLP. Learn prompt engineering and AI content creation with hands-on projects and expert mentoring at Teks Academy.",
    href: "/courses/best-generative-ai-course-training-institute",
    cardimg: blue4,
    alt_cardimg: " Generative-AI",

    enq: "Enquiry Now",

  },
  {
    // revit 
    id: "best-SAP-MM-course-training-institute",
    certification: "SAP MM ",
    coursename: " SAP-MM",
    certification_data: "Learn procurement, inventory management, invoice verification, and SAP tools from experts. Get real-time system access and job-ready training in SAP Materials Management.",
    href: "/courses/best-sapmm-course-training-institute",
    cardimg: blue1,
    alt_cardimg: "SAP-MM",
    enq: "Enquiry Now",

  },
  {
    // revit 
    id: "best-Cyber-Security-course-training-institute",
    certification: " Cyber Security ",
    coursename: " Cyber-Security",
    certification_data: "Gain skills in ethical hacking, firewalls, and network security. Learn tools like Wireshark, Metasploit, and SOC operations from certified trainers with placement support.",
    href: "/courses/best-cyber-security-course-training-institute",
    cardimg: blue,
    alt_cardimg: " Cyber-Security",
    enq: "Enquiry Now",

  },


];
const postgraduation = [
  {
    id: 1,
    cardimg: iitcardimg,
    alt_cardimg: "Full-Stack-Python",
    logo: IIT_Logo_navbar,
    alt_logo: 'iit guwahati logo',
    certification: "  Full Stack Python  ",
    coursename: " Full-Stack-Python",
    certification_data:
      " The best full stack developer training makes you a pro in Python, Django, Flask, React, and MySQL. This advanced certification course covers all the modern tools that help in coding.",
    href: "/courses/best-full-stack-python-development-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 2,
    cardimg: iitcardimg,
    alt_cardimg: "Full-Stack-Python",
    logo: IIT_Logo_navbar,
    alt_logo: 'iit guwahati logo',
    certification: " Full Stack Java ",
    coursename: " Full-Stack-Java",
    certification_data:
      "Become a full stack Java developer by mastering Java, Spring Boot, Angular, React, and SQL to build dynamic web applications. Lets Conquer Front-end and Back-end with ease. ",
    href: "/courses/best-full-stack-java-development-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 3,
    cardimg: iitcardimg,
    alt_cardimg: "Full-Stack-Python",
    alt_logo: 'iit guwahati logo',

    logo: IIT_Logo_navbar,
    certification: " Data Science ",
    coursename: " Data-Science",
    certification_data:
      " The course covers data visualization, statistical analysis, and data mining techniques using modern AI tools. Offering advanced SQL, Power BI, Python, and Tableau course.",
    href: "/courses/best-data-science-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 4,
    cardimg: iitcardimg,
    alt_cardimg: "Digital-Marketing",
    logo: IIT_Logo_navbar,
    alt_logo: 'iit guwahati logo',

    certification: " Digital Marketing ",
    coursename: " Digital-Marketing",
    certification_data:
      "Expertise in SEO, Google Ads, social media, Content Marketing, and AI tools with our excellent digital marketing course. Get 100% placement assistance for aspiring marketers",
    href: "/courses/best-digital-marketing-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 5,
    cardimg: iitcardimg,
    alt_cardimg: " AWS-and-DevOps",
    alt_logo: 'iit guwahati logo',

    logo: IIT_Logo_navbar,
    certification: " AWS and DevOps ",
    coursename: " AWS-and-DevOps",
    certification_data:
      "The AWS & DevOps training in Hyderabad, helps in learning Cloud Computing, CI/CD, Docker, Kubernetes, and Automation from leading software training institute.",
    href: "/courses/best-awsplusdevops-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 6,
    cardimg: iitcardimg,
    alt_cardimg: "Building-Information-Modeling",
    alt_logo: 'iit guwahati logo',
    logo: IIT_Logo_navbar,
    certification: "BIM",
    coursename: " Building-Information-Modeling",
    certification_data:
      "Learn Building Information Modeling (BIM) under guidance of most experienced trainers in AutoCAD, Revit, 3D Visualization, and Construction Technology. Join the best BIM Course!",
    href: "/courses/best-bim-building-information-modeling-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 7,
    cardimg: iitcardimg,
    alt_cardimg: " Multimedia-&-Animation",
    alt_logo: 'iit guwahati logo',

    logo: IIT_Logo_navbar,
    certification: "Multimedia  ",
    coursename: " Multimedia-&-Animation",
    certification_data:
      "Turn your passion into a profession with mesmerizing Multimedia Training in Hyderabad. Expertise in graphic design, video editing, 3D animation, and VFX.",
    href: "/courses/best-multimedia-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    // data analytics
    id: 8,
    cardimg: iitcardimg,
    alt_cardimg: " Data-Analytics",
    alt_logo: 'iit guwahati logo',
    logo: IIT_Logo_navbar,
    certification: " Data Analytics  ",
    coursename: "  Data-Analytics",
    certification_data: "Learn Python, SQL, Power BI, and Machine Learning for data-driven decision-making. Master data visualization, predictive analytics, and real-world projects to boost your Data Analytics career.",
    href: "/courses/best-data-analytics-course-training-institute",
    enq: "Enquiry Now",

  },
];

const advancedcertification = [
  {
    id: 1,
    cardimg: blue3,
    logo: teksacademy,
    certification: " Full Stack Python ",
    coursename: " Full-Stack-Python",
    certification_data:
      " The best full stack developer training makes you a pro in Python, Django, Flask, React, and MySQL. This advanced certification course covers all the modern tools that help in coding.",
    href: "/courses/best-full-stack-python-development-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 2,
    cardimg: blue,
    logo: teksacademy,
    certification: " Full Stack Java ",
    coursename: " Full-Stack-Java",
    certification_data:
      "Become a full stack Java developer by mastering Java, Spring Boot, Angular, React, and SQL to build dynamic web applications. Lets Conquer Front-end and Back-end with ease. ",
    href: "/courses/best-full-stack-java-development-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 3,
    cardimg: blue1,
    logo: teksacademy,
    certification: " Data Science ",
    coursename: " Data-Science",
    certification_data:
      " The course covers data visualization, statistical analysis, and data mining techniques using modern AI tools. Offering advanced SQL, Power BI, Python, and Tableau course.",
    href: "/courses/best-data-science-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 4,
    cardimg: blue4,
    logo: teksacademy,
    certification: "No.1 Digital Marketing Course in Hyderabad",
    coursename: " Digital-Marketing",
    certification_data:
      "Expertise in SEO, Google Ads, social media, Content Marketing, and AI tools with our excellent digital marketing course. Get 100% placement assistance for aspiring marketers",
    href: "/courses/best-digital-marketing-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 5,
    cardimg: blue2,
    logo: teksacademy,
    certification: "Get Certified AWS and DevOps Course",
    coursename: " AWS-and-DevOps",
    certification_data:
      "The AWS & DevOps training in Hyderabad, helps in learning Cloud Computing, CI/CD, Docker, Kubernetes, and Automation from leading software training institute.",
    href: "/courses/best-awsplusdevops-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 6,
    cardimg: blue4,
    logo: teksacademy,
    certification: " VLSI Course with Placement Assistance",
    coursename: " VLSI-Course",
    certification_data:
      " Master best VLSI training with practical training in HDL, FPGA, ASIC design, and verification. Semiconductor technology awaits! Secure jobs in electronics and chip design industry.",
    href: "/courses/best-vlsi-course-training-institute-hyderabad",
    enq: "Enquiry Now",
  },
  {
    id: 7,
    cardimg: blue,
    logo: teksacademy,
    certification: "Building Information Modeling (BIM) Software Course",
    coursename: " Revit-MEP",
    certification_data:
      " Learn Building Information Modeling (BIM) under guidance of most experienced trainers in AutoCAD, Revit, 3D Visualization, and Construction Technology. Join the best BIM Course!",
    href: "/courses/best-bim-building-information-modeling-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 8,
    cardimg: blue4,
    logo: teksacademy,
    certification: "Best Software Testing Tools Training",
    coursename: " Software-Testing-Tools",
    certification_data:
      " Become an expert in Manual & Automation Testing with industry-leading tools- Selenium, JIRA, LoadRunner, and QTP. Work on real-time QA and software testing projects",
    href: "/courses/best-testingtools-course-training-institute",
    enq: "Enquiry Now",
  },
];
const CourseList = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("advancedcertification");

  const [isCourseFormOpen, setIsCourseFormOpen] = useState();
  const openCourseForm = (id) => {
    setIsCourseFormOpen(id);
  };
  // Function to close the form
  const closeCourseForm = () => {
    setIsCourseFormOpen(null);
  };
  return (
    <>
      {/* <div classcertification="main_container">
        <div classcertification="w-full arrage sm:w-[80%] md:w-[70%]  xl:w-[100%]  2xl:w-[82%]  mx-auto">
          <div classcertification="flex items-center justify-center ">
            <div classcertification="grid items-center grid-cols-1  sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 xl:gap-x-10 2xl:gap-y-10 lg:gap-x-10 lg:gap-y-10 md:gap-x-5 sm:gap-x-4 xs:gap-y-4">
              {course?.map((card) => (
                <Link key={card.id} href={card?.href} >
                  <div key={card.id} classcertification="course_details border h-80  rounded-md shadow-lg">
                    <div classcertification="relative h-[43%]">
                      <Image src={card.cardimg} alt="course" classcertification="w-full h-full rounded-t-lg" />
                      <div classcertification="details_company_logo bg-white 2xl:w-32 2xl:p-2 rounded-lg shadow-md absolute left-1/2 -translate-x-1/2  -translate-y-1/2">
                        <Image src={teksacademy} alt="company" classcertification="details_company" />
                      </div>
                    </div>
                    <div classcertification="details_section font-semibold 2xl:text-[14px]  2xl:p-4 2xl:pt-8   h-[57%] flex flex-col justify-center xl:gap-y-3 lg:gap-y-3">
                      <h1>{card.certification}</h1>
                      <div classcertification="course_certification_data font-normal text-[8px]">{card?.certification_data}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div> */}
      {/* Tab Navigation */}
      <div className=" flex flex-wrap justify-center gap-4 pb-6 xl:pb-10 lg:gap-[3rem] 3xl:gap-[4rem]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`h-8 w-36 2xl:w-[12rem] 2xl:h-9 3xl:h-11 3xl:w-[14rem] rounded-[10px] font-normal text-[0.8rem] 2xl:text-[1rem] 3xl:text-[1.2rem] shadow-md transition ${activeTab === tab.id
              ? "bg-[#2a619d] text-white"
              : "bg-white text-[#2a619d] hover:bg-[#2a619d] border-[#2a619d] border hover:text-white"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {activeTab === "postgraduation" && (
        <div className="main_container ">
          <div className="w-full 2xl:w-[96%] 3xl:w-[86%] mx-auto ">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 md:gap-4 lg:gap-10 xl:gap-3 2xl:gap-9 3xl:gap-12 4xl:gap-14 px-12 sm:px-2 lg:px-14 xl:px-0">
              {postgraduation.map((card) => (
                <div
                  key={card.id}
                  className="border flex flex-col rounded-2xl shadow-lg h-72 lg:h-96 xl:h-[340px] 2xl:h-96 3xl:h-[420px] "
                >
                  <div className="relative h-[45%] w-full">
                    <Image
                      width={180}
                      height={100}
                      src={card.cardimg}
                      alt={card.alt_cardimg}
                      className="w-full max-w-sm h-full rounded-t-lg"
                    />
                    <div className="absolute rounded-md lg:rounded-xl w-2/3 h-10 lg:h-11 xl:h-12 2xl:h-14 shadow-md flex justify-center items-center bottom-0 left-1/2 bg-white translate-y-1/2 -translate-x-1/2">
                      <Image
                        width={180}
                        height={100}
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
                        <button onClick={() => openCourseForm(card.id)} className="text-[11px] lg:text-sm xl:text-xs px-2 py-[6px] xl:px-[8px] 2xl:px-5 2xl:py-2 3xl:text-sm lg:px-5 rounded-md shadow-md transition bg-[#2A619D] text-[#fff] hover:bg-[#fff] border-[#2A619D] border hover:text-[#2A619D]">
                          {card.enq}
                        </button>
                        {isCourseFormOpen === card.id && (
                          <div className="fixed inset-0 flex items-center z-50 justify-center bg-black bg-opacity-50">
                            <div className="bg-white p-2 rounded-lg shadow-lg w-96">
                              <div className="mt-3">
                                <div className="flex justify-between px-4">
                                  <div className="text-md font-semibold align-center">
                                    Enquiry Form
                                  </div>
                                  <div className=" mb-4">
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
                      <div>
                        <Link
                          rel="preconnect"
                          href={card.href}
                          className="text-[11px] lg:text-sm xl:text-xs px-2 py-[6px] xl:px-[8px] 2xl:px-5 2xl:py-2 3xl:text-sm lg:px-5 rounded-md shadow-md transition bg-white text-[#FE543D] hover:bg-[#FE543D] border-[#FE543D] border hover:text-white"
                        >
                          Know&nbsp;More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {activeTab === "advancedcertification" && (
        <div className="main_container">
          <div className="w-full 2xl:w-[96%] 3xl:w-[86%] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 md:gap-4 lg:gap-10 xl:gap-3 2xl:gap-9 3xl:gap-12 4xl:gap-14 px-12 sm:px-2 lg:px-14 xl:px-0">
              {coursedata.map((card) => (
                <div
                  key={card.id}
                  className="border-4 border-green-800 flex flex-col rounded-2xl shadow-lg h-auto"
                >
                  <div className="relative h-[45%] w-full">
                    <Image
                      width={100}
                      height={150}
                      src={card.cardimg}
                      alt={card.alt_cardimg}
                      className="w-full max-w-sm h-full rounded-t-lg"
                    />
                    <div className="absolute rounded-md lg:rounded-lg w-[56%] h-10 lg:h-11 xl:h-12 shadow-md flex justify-center items-center bottom-0 left-1/2 bg-white translate-y-1/2 -translate-x-1/2">
                      <Image
                        width={100}
                        height={150}
                        src={teksacademy}
                        alt="teks academy logo"
                        className="w-[86%] h-7 lg:h-8 xl:h-9"
                      />
                    </div>
                  </div>

                  <div className="flex h-[55%] p-2 md:p-3 lg:p-4 2xl:px-6 flex-col gap-y-2 justify-between mt-4 2xl:mt-6">
                    <div className="font-semibold pr-2 text-[0.7rem] lg:text-[1rem] xl:text-[14px] 2xl:text-[18px] 3xl:text-[1.34rem]">
                      {card.certification}
                    </div>
                    <div className="font-normal text-[8px] lg:text-[10px] xl:text-[9px] 2xl:text-[10px] 3xl:text-[11px]">
                      {card.certification_data}
                    </div>
                    <div className="flex justify-between w-full">
                      {/* <Link href="/discover/contact-us">
                        <button className="text-[11px] lg:text-sm xl:text-xs px-2 py-[6px] xl:px-[8px] 2xl:px-5 2xl:py-2 3xl:text-sm lg:px-5 rounded-md shadow-md transition bg-[#2A619D] text-[#fff] hover:bg-[#fff] border-[#2A619D] border hover:text-[#2A619D]">
                          {card.enq}
                        </button>
                      </Link> */}
                      <div>
                        <button onClick={() => openCourseForm(card.id)} className="text-[11px] lg:text-sm xl:text-xs px-2 py-[6px] xl:px-[8px] 2xl:px-5 2xl:py-2 3xl:text-sm lg:px-5 rounded-md shadow-md transition bg-[#2A619D] text-[#fff] hover:bg-[#fff] border-[#2A619D] border hover:text-[#2A619D]">
                          {card.enq}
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
                        rel="preconnect"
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
          </div>
        </div>
      )}
    </>
  );
};
export default CourseList;