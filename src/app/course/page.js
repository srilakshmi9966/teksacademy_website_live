"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import CourseForm from "../forms/courseform";
import { RxCross2 } from "react-icons/rx";
import Ebookfrom from "../forms/Ebookform";
import Head from "next/head";
import { usePathname } from "next/navigation";
import metadata from "../../app/metadata.json";
import MostSearchedTerms from "../components/MostSearchedTerms";
import Link from "next/link";
const teksacademy =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy.webp";
// const IIT_Logo_navbar =
//   "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/IIT_Logo_navbar.webp";
const IIT_Logo_navbar ="/patna/IIT.png";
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
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courseshttps://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/testingtools.webp";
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
const tabs = [
  { id: "advancedcertification", label: "Employment Program" },
  { id: "postgraduation", label: "TIH-IIT Certification Program" },
];

const coursedata = [
  // python
  {
    id: "best-full-stack-python-development-course-training-institute",
    certification: " Full-Stack Python ",
    coursename: " Full-Stack-Python",
    certification_data:
      "Crack Python with Django, Flask, React, and MySQL to build powerful and robust web applications. Get an exclusive opportunity to learn from decades of industry-experienced faculty.",
    href: "/courses/best-full-stack-python-development-course-training-institute",
    cardimg: blue1,
    alt_cardimg: "Full-Stack-Python course image",
    enq: "Enquiry Now",
  },
  {
    // java
    id: "best-full-stack-java-development-course-training-institute",
    certification: " Full-Stack Java ",
    coursename: "Full-Stack-Java",
    certification_data:
      "Gain expertise in Core Java, Spring Boot, Hibernate, SQL, and REST APIs to build enterprise-level apps. Teks guides you toward high-demand roles like Java Developer and DevOps Engineer. ",
    href: "/courses/best-full-stack-java-development-course-training-institute",
    cardimg: blue4,
    alt_cardimg: "Full-Stack Java course image",
    enq: "Enquiry Now",
  },
  // Data Science
  {
    id: "best-data-science-course-training-institute",
    certification: " Data Science ",
    coursename: "Data-Science",
    certification_data:
      "Learn most simplified and Advanced data science with AI, Machine Learning, Python, Deep Learning, and Big Data to solve real-world challenges. Let’s step into the future of data innovations.  ",
    href: "/courses/best-data-science-course-training-institute",
    cardimg: blue,
    alt_cardimg: "Data-Science course image",
    enq: "Enquiry Now",
  },
  // AWS & DevOps
  {
    id: "best-awsplusdevops-course-training-institute",
    certification: " AWS & DevOps",
    coursename: "AWS-&-DevOps",
    certification_data:
      "Explore the power of AWS, CI/CD, Docker, Kubernetes, and Automation to build resilient, cloud-native systems. Gain practical expertise in DevOps tools and practices and build futuristic skills.",
    href: "/courses/best-awsplusdevops-course-training-institute",
    cardimg: blue3,
    alt_cardimg: "AWS-&-DevOps course image",
    enq: "Enquiry Now",
  },
  // digital marketing
  {
    id: "best-digital-marketing-course-training-institute",
    certification: " Digital Marketing ",
    coursename: "Digital-Marketing",
    certification_data:
      "Become a digital marketer with advanced SEO techniques, high-impact Google Ads strategies, dynamic social media management, data-driven content strategy, and in-depth marketing analytics.",
    href: "/courses/best-digital-marketing-course-training-institute",
    cardimg: blue4,
    alt_cardimg: "Digital-Marketing course image",
    enq: "Enquiry Now",
  },
  {
    // data analytics
    id: "best-data-analytics-course-training-institute",
    certification: "Data Analytics  ",
    coursename: "Data-Analytics",
    certification_data:
      "Learn Python, SQL, Power BI, and Machine Learning for data-driven decision-making. Master data visualization, predictive analytics, and real-world projects to boost your Data Analytics career.",
    href: "/courses/best-data-analytics-course-training-institute",
    cardimg: blue,
    alt_cardimg: "Data-Analytics course image",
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
    alt_cardimg: "Salesforce-Course course image",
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
    alt_cardimg: "Building-Information-Modeling course image",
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
    alt_cardimg: "SAP-FICO course image",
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
    alt_cardimg: "Medical-Coding course image",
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
    alt_cardimg: "Software-Testing-Tools course image",
    enq: "Enquiry Now",
  },
  // vlsi
  {
    id: "best-vlsi-course-training-institute-hyderabad",
    certification: "VLSI ",
    coursename: "VLSI-Course",
    certification_data:
      "Master best VLSI training with practical training in HDL, FPGA, ASIC design, and verification. Semiconductor technology awaits! Secure jobs in electronics and chip design industry.",
    href: "/courses/best-vlsi-course-training-institute-hyderabad",
    cardimg: blue2,
    alt_cardimg: "VLSI-Course course image",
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
    alt_cardimg: "Multimedia-&-Animation course image",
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
    alt_cardimg: "Advanced-Excel course image",
    enq: "Enquiry Now",
  },

  {
    // autocad
    id: "best-AutoCAD-course-training-institute",
    certification: "AutoCAD",
    coursename: " AutoCAD",
    certification_data:
      "With the best AutoCAD training institute, you will become an expert with practical training in architectural drafting, 3D modeling, and automation. Learn industry-standard tools for building designs.",
    href: "/courses/best-autocad-course-training-institute",
    cardimg: blue3,
    alt_cardimg: "AutoCAD course image",
    enq: "Enquiry Now",
  },
  {
    // revit
    id: "best-Revit-MEP-course-training-institute",
    certification: " Revit MEP ",
    coursename: " Revit-MEP",
    certification_data:
      "Master Revit MEP for Mechanical, Electrical, and Plumbing Design by doing hands-on projects. Gain expertise in BIM workflows, 3D modeling, and coordination with the top Revit MEP training.",
    href: "/courses/best-revit-mep-course-training-institute",
    cardimg: blue2,
    alt_cardimg: " Revit-MEP course image",
    enq: "Enquiry Now",
  },
  {
    // bussiness analytics
    id: "best-Bussiness-Analytics-course-training-institute",
    certification: " Business Analytics ",
    coursename: " Bussiness-Analytics",
    certification_data:
      "Master Excel, SQL, Power BI & data-driven decisions. This analytics program prepares you for analyst roles with hands-on tools and business intelligence techniques.",
    href: "/courses/best-business-analytics-course-training-institute",
    cardimg: blue2,
    alt_cardimg: "Bussiness-Analytics course image",
    enq: "Enquiry Now",
  },
  {
    // gen ai
    id: "best-Generative-AI-course-training-institute",
    certification: " Generative AI ",
    coursename: " Generative-AI",
    certification_data:
      "Master GenAI tools like ChatGPT, DALL·E & NLP. Learn prompt engineering and AI content creation with hands-on projects and expert mentoring at Teks Academy.",
    href: "/courses/best-generative-ai-course-training-institute",
    cardimg: blue4,
    alt_cardimg: "Generative-AI course image",
    enq: "Enquiry Now",
  },
  {
    // sap mm
    id: "best-SAP-MM-course-training-institute",
    certification: "SAP MM ",
    coursename: " SAP-MM",
    certification_data:
      "Learn procurement, inventory management, invoice verification, and SAP tools from experts. Get real-time system access and job-ready training in SAP Materials Management.",
    href: "/courses/best-sapmm-course-training-institute",
    cardimg: blue1,
    alt_cardimg: "SAP-MM course image",
    enq: "Enquiry Now",
  },
  {
    // cyber security
    id: "best-Cyber-Security-course-training-institute",
    certification: " Cyber Security ",
    coursename: " Cyber-Security",
    certification_data:
      "Gain skills in ethical hacking, firewalls, and network security. Learn tools like Wireshark, Metasploit, and SOC operations from certified trainers with placement support.",
    href: "/courses/best-cyber-security-course-training-institute",
    cardimg: blue,
    alt_cardimg: "Cyber-Security course image",
    enq: "Enquiry Now",
  },

  // {
    
  //   id: "BFSI",
  //   certification: " BFSI ",
  //   coursename: " BFSI",
  //   certification_data:
  //     "Master cutting-edge Digital Banking, Core Banking, Mutual Funds, Financial Planning, and InsurTech with modules in Cybersecurity, Compliance, and Securities Systems.",
  //   href: "/courses/banking-financial-services-and-insurance-course",
  //   cardimg: blue1,
  //   alt_cardimg: "BFSI_image",
  //   enq: "Enquiry Now",
  // },
  {
    // pmp
    id: "PMP",
    certification: " PMP ",
    coursename: " Project Management Professionals",
    certification_data:
      "Master leadership, team management, risk analysis, and communication with modules in governance, budgeting, negotiation, and conflict resolution to lead modern projects.",
    href: "/courses/project-management-certification-course",
    cardimg: blue,
    alt_cardimg: "PMP",
    enq: "Enquiry Now",
  },
   
];
const postgraduation = [
  {
    id: 1,
    cardimg: iitcardimg,
    alt_cardimg: "Full-Stack Python course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: "  Full-Stack Python  ",
    coursename: " Full-Stack-Python",
    certification_data:
      "Learn full-stack Python development with advanced technologies like Django, Flask, React, and MySQL to build dynamic, real-world web apps. Experience IIT curriculum and training.  ",
    href: "/courses/best-full-stack-python-development-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 2,
    cardimg: iitcardimg2,
    alt_cardimg: "Full-Stack-Java course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: " Full-Stack Java ",
    coursename: " Full-Stack-Java",
    certification_data:
      "Launch your tech career with Core Java, Spring Boot, APIs, React, DevOps, and databases through real-world projects guided by industry experts. Also gain hands-on experience, IIT credibility, and job-ready skills.  ",
    href: "/courses/best-full-stack-java-development-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 3,
    cardimg: iitcardimg,
    logo: IIT_Logo_navbar,
    alt_cardimg: "Data-Science course image",
    alt_logo: "IIT Guwahati logo",
    certification: " Data Science ",
    coursename: " Data-Science",
    certification_data:
      " Experience the most streamlined approach to Data Science! Learn cutting-edge skills in AI-ML, Python-Deep Learning, and Big Data to solve real-world challenges and drive the future of data revolution.",
    href: "/courses/best-data-science-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 4,
    cardimg: iitcardimg2,
    alt_cardimg: "Digital Marketing course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: " Digital Marketing ",
    coursename: " Digital-Marketing",
    certification_data:
      "This course makes you a pro in SEO, Google Ads, social media, content strategy, and analytics to craft impactful digital campaigns. It combines creativity, automation, and AI tools in modern marketing. ",
    href: "/courses/best-digital-marketing-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 5,
    cardimg: iitcardimg,
    alt_cardimg: "AWS and DevOps course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: " AWS and DevOps ",
    coursename: " AWS-and-DevOps",
    certification_data:
      "Master leading AWS Cloud Solutions, end-to-end CI/CD Pipelines, Docker Containerization, Kubernetes Orchestration, and Advanced Infrastructure Automation to build scalable, cloud-native systems. ",
    href: "/courses/best-awsplusdevops-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 6,
    cardimg: iitcardimg2,
    alt_cardimg: "Building-Information-Modeling course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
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
    alt_cardimg: "Multimedia-&-Animation course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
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
    cardimg: iitcardimg2,
    alt_cardimg: "Data Analytics course image",
    logo: IIT_Logo_navbar,
    alt_logo: "IIT Guwahati logo",
    certification: " Data Analytics  ",
    coursename: "  Data-Analytics",
    certification_data:
      "Learn Python, SQL, Power BI, and Machine Learning for data-driven decision-making. Master data visualization, predictive analytics, and real-world projects to boost your Data Analytics career.",
    href: "/courses/best-data-analytics-course-training-institute",
    enq: "Enquiry Now",
  },
];

const advancedcertification = [
  {
    id: 1,
    cardimg: blue3,
    alt_cardimg: "Full-Stack-Python",
    logo: teksacademy,
    alt_logo: "teksacademy logo",
    certification: " Full-Stack Python ",
    coursename: " Full-Stack-Python",
    certification_data:
      " The best full stack developer training makes you a pro in Python, Django, Flask, React, and MySQL. This advanced certification course covers all the modern tools that help in coding.",
    href: "/courses/best-full-stack-python-development-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 2,
    cardimg: blue,
    alt_cardimg: "Full-Stack-Java",
    alt_logo: "teksacademy logo",
    logo: teksacademy,
    certification: " Full-Stack Java ",
    coursename: " Full-Stack-Java",
    certification_data:
      "Become a full stack Java developer by mastering Java, Spring Boot, Angular, React, and SQL to build dynamic web applications. Lets Conquer Front-end and Back-end with ease. ",
    href: "/courses/best-full-stack-java-development-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 3,
    cardimg: blue1,
    alt_cardimg: "Data-Science",
    logo: teksacademy,
    alt_logo: "teksacademy logo",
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
    alt_cardimg: "Digital-Marketing",
    alt_logo: "teksacademy logo",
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
    alt_cardimg: "AWS-and-DevOps",
    alt_logo: "teksacademy logo",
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
    alt_cardimg: "VLSI-Course",
    alt_logo: "teksacademy logo",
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
    alt_cardimg: "Building-Information-Modeling",
    alt_logo: "teksacademy logo",
    certification: "Building Information Modeling (BIM) Software Course",
    coursename: " Building-Information-Modeling",
    certification_data:
      " Learn Building Information Modeling (BIM) under guidance of most experienced trainers in AutoCAD, Revit, 3D Visualization, and Construction Technology. Join the best BIM Course!",
    href: "/courses/best-bim-building-information-modeling-course-training-institute",
    enq: "Enquiry Now",
  },
  {
    id: 8,
    cardimg: blue4,
    alt_cardimg: "Software-Testing-Tools",
    logo: teksacademy,
    alt_logo: "teksacademy logo",
    certification: "Best Software Testing Tools Training",
    coursename: " Software-Testing-Tools",
    certification_data:
      " Become an expert in Manual & Automation Testing with industry-leading tools- Selenium, JIRA, LoadRunner, and QTP. Work on real-time QA and software testing projects",
    href: "/courses/best-testingtools-course-training-institute",
    enq: "Enquiry Now",
  },
];
export default function CourseList() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("advancedcertification");

  // console.log(metadata?.course?.dynamicTitle, metadata?.course?.description ,"metadatafdfd")
  const [selectedCourse, SetSelectedCourse] = useState("");
  const [filteredCourse, SetFilteredCourse] = useState(coursedata);
  const handleSearch = (e) => {
    const term = e.target.value;
    SetSelectedCourse(term);
    if (term.trim() === "") {
      SetFilteredCourse(coursedata);
    } else {
      const result = coursedata.filter((course) =>
        course.coursename
          .toLowerCase()
          .replace(/-/g, " ")
          .includes(term.toLowerCase().trim())
      );
      SetFilteredCourse(result);
    }
  };
  const [isCourseFormOpen, setIsCourseFormOpen] = useState();
  const openCourseForm = (id) => {
    setIsCourseFormOpen(id);
  };
  // Function to close the form
  const closeCourseForm = () => {
    setIsCourseFormOpen(null);
  };

  const pathname = usePathname();
  const lastPart = pathname.split("/").pop();

  useEffect(() => {
    document.title = `${metadata["course"]?.dynamicTitle} `;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = `${metadata["course"]?.description}`;
  }, [metadata["course"]?.dynamicTitle, metadata["course"]?.description]);
  // console.log('sviduso',[metadata["course"]?.dynamicTitle, metadata["course"]?.description])

  const mostSearched = [
    {
      name: "Java course in Hyderabad",
      href: "/courses/best-full-stack-java-development-course-training-institute",
    },
    {
      name: "Python course in Hyderabad",
      href: "/courses/best-full-stack-python-development-course-training-institute",
    },
    {
      name: "Data Science course in Hyderabad",
      href: "/courses/best-data-science-course-training-institute",
    },
    {
      name: "Aws&DevOps course Hyderabad",
      href: "/courses/best-awsplusdevops-course-training-institute",
    },
    {
      name: "Digital Marketing Course Training",
      href: "/courses/best-digital-marketing-course-training-institute",
    },
    {
      name: "SAP Fico Course training Hyderabad",
      href: "/courses/best-sap-fico-finance-and-controlling-course-training-institute",
    },
    {
      name: "SAP MM course",
      href: "/courses/best-sapmm-course-training-institute",
    },
    {
      name: "Medical Coding Courses",
      href: "/courses/best-medical-coding-course-training-institute",
    },
    {
      name: "Testing Tools course",
      href: "/courses/best-testingtools-course-training-institute",
    },
    {
      name: "Salesforce course",
      href: "/courses/best-salesforce-admin-development-course-training-institute",
    },
    {
      name: "BIM course in ameerpet",
      href: "/courses/best-bim-building-information-modeling-course-training-institute",
    },
    {
      name: "VLSI course training",
      href: "/courses/best-vlsi-course-training-institute-hyderabad",
    },
    {
      name: "Business Analysis Course Hyderabad",
      href: "/courses/best-business-analytics-course-training-institute",
    },
    {
      name: "Generative AI Course",
      href: "/courses/best-generative-ai-course-training-institute",
    },
    {
      name: "Cyber Security course",
      href: "/courses/best-cyber-security-course-training-institute",
    },
    {
      name: "banking financial services and insurance course",
      href: "/courses/banking-financial-services-and-insurance-course",
    },
    {
      name: "project management certification course",
      href: "/courses/project-management-certification-course",
    },
  ];

  return (
    <>
      <Head>
        <script type="application/ld+json">
          dangerouslySetInnerHTML=
          {{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              name: "Top Software Training Courses in Hyderabad-Teks Academy",
              image:
                "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy_14years.webp",
              description:
                "Browse industry-relevant software training courses at Teks Academy. Certified trainers & placement support.",
              brand: {
                "@type": "Brand",
                name: "Teks Academy",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                ratingCount: "2500",
              },
            }),
          }}
        </script>
      </Head>
      <div className="w-full flex justify-center">
        <div className="relative my-4  pb-8 2xl:mt-[2.5rem] w-fit px-2 flex flex-col items-center">
          <div className="text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-semibold leading-[48px] tracking-[-0.014em] flex">
            <span className="">Our Courses</span>
          </div>
          <svg
            className="absolute top-8 w-full h-auto" // Increased width and height
            viewBox="0 0 110 12"
          >
            <path
              d="M0 10 Q80 -4 190 27"
              stroke="orangered"
              strokeWidth="0.7"
              fill="transparent"
              strokeLinecap="square"
            />
          </svg>
        </div>
      </div>

      <div className=" flex main_container flex-wrap justify-center gap-4 pb-6 xl:pb-10 lg:gap-[3rem] 3xl:gap-[4rem] ">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`h-8 w-fit px-4  2xl:h-9 3xl:h-11  rounded-[10px] font-normal text-[0.8rem] 2xl:text-[1rem] 3xl:text-[1.2rem] shadow-md transition ${
              activeTab === tab.id
                ? "bg-[#2a619d] text-white"
                : "bg-white text-[#2a619d] hover:bg-[#2a619d] border-[#2a619d] border hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="main_container">
        <div className="w-full 2xl:w-[96%] 3xl:w-[86%] mx-auto pb-4">
          <div className="flex justify-end">
            <input
              type="text"
              value={selectedCourse}
              onChange={handleSearch}
              placeholder="Search for a course.."
              className="xs:w-44 px-4 lg:w-52 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2a619d] border-[#2a619d] placeholder:text-sm"
            />
          </div>
        </div>
      </div>

      {activeTab === "postgraduation" && (
        <div className="main_container">
          <div className="w-full 2xl:w-[96%] 3xl:w-[86%] mx-auto pb-14">
            {(() => {
              const filteredCourses = postgraduation.filter((card) =>
                card.coursename
                  .toLowerCase()
                  .includes(selectedCourse.toLowerCase().trim())
              );

              if (filteredCourses.length === 0) {
                return (
                  <div className="text-center text-red-600 text-lg  font-semibold mt-10 h-[80vh] pt-56">
                    ❌ No such course exists
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 md:gap-4 lg:gap-10 xl:gap-3 2xl:gap-9 3xl:gap-12 4xl:gap-14 px-12 sm:px-2 lg:px-14 xl:px-0">
                  {filteredCourses.map((card) => (
                    <div
                      key={card.id}
                      className="border flex flex-col rounded-2xl shadow-lg h-72 lg:h-96 xl:h-[340px] 2xl:h-96 3xl:h-[420px] cursor-pointer"
                      // onClick={(e) => {
                       
                      //   if (
                      //     !e.target.closest("button") &&
                      //     !e.target.closest("a")
                      //   ) {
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
                              className="
                          text-[11px] lg:text-sm xl:text-xs 
                          px-2 py-1 lg:px-5 xl:px-2 2xl:px-5 2xl:py-2 
                          rounded-md shadow-md transition bg-[#2A619D] text-[#fff] hover:bg-[#fff] border-[#2A619D] border hover:text-[#2A619D]"
                            >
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
                                          onClick={() =>
                                            setIsCourseFormOpen(null)
                                          }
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
                              href={card.href}
                              className="
                          text-[11px] lg:text-sm xl:text-xs 
                          px-2 py-1 lg:px-5 xl:px-2 2xl:px-5 2xl:py-2 
                          rounded-md shadow-md transition 
                          bg-white text-red-600 border border-red-600
                          hover:bg-red-600 hover:text-white 
                          focus:outline-none focus:ring-2 focus:ring-red-500
                          dark:bg-gray-800 dark:text-red-400 dark:border-red-400
                          dark:hover:bg-red-400 dark:hover:text-gray-800"
                            >
                              Know&nbsp;More
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {activeTab === "advancedcertification" && (
        <div className="main_container">
          <div className="w-full 2xl:w-[96%] 3xl:w-[86%] mx-auto pb-14">
            {(() => {
              const filteredCourses = coursedata.filter((card) =>
                card.coursename
                  .toLowerCase()
                  .includes(selectedCourse.toLowerCase().trim())
              );

              if (filteredCourses.length === 0) {
                return (
                  <div className="text-center text-red-600 text-lg font-semibold h-[80vh] pt-40 mt-10">
                    ❌ No such course exists
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 md:gap-4 lg:gap-10 xl:gap-3 2xl:gap-9 3xl:gap-12 4xl:gap-14 px-12 sm:px-2 lg:px-14 xl:px-0">
                  {filteredCourses.map((card) => (
                    <div
                      key={card.id}
                      className="border flex flex-col rounded-2xl shadow-lg h-auto cursor-pointer"
                      // onClick={(e) => {
                      //   if (!e.target.closest("button")) {
                      //     window.location.href = card.href;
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
                          <div>
                            <button
                              onClick={() => openCourseForm(card.id)}
                              className="text-[11px] lg:text-sm xl:text-xs px-2 py-[6px] xl:px-[8px] 2xl:px-5 2xl:py-2 3xl:text-sm lg:px-5 rounded-md shadow-md transition bg-[#2A619D] text-[#fff] hover:bg-[#fff] border-[#2A619D] border hover:text-[#2A619D]"
                            >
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
                                          onClick={() =>
                                            setIsCourseFormOpen(null)
                                          }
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
                            className="
          text-[11px] lg:text-sm xl:text-xs 
          px-2 py-1 lg:px-5 xl:px-2 2xl:px-5 2xl:py-2 
          rounded-md shadow-md transition 
          bg-white text-red-600 border border-red-600
          hover:bg-red-600 hover:text-white 
          focus:outline-none focus:ring-2 focus:ring-red-500
          dark:bg-gray-800 dark:text-red-400 dark:border-red-400
          dark:hover:bg-red-400 dark:hover:text-gray-800
        "
                            onClick={(e) => e.stopPropagation()}
                          >
                            Know&nbsp;More
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      <MostSearchedTerms terms={mostSearched} />
    </>
  );
}
