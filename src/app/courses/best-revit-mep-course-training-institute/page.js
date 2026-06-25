import Accordian from "@/app/components/Accordian";
import Coursepagebanner from "@/app/components/Coursepagebanner";
import Excel from "@/app/components/Excel";
import Hiringcompanies from "@/app/components/Hiringcompanies";
import MostSearchedTerms from "@/app/components/MostSearchedTerms";
import Nutshell from "@/app/components/Nutshell";
import Partners from "@/app/components/Partners";
import Partnershiptabs from "@/app/components/Partnershiptabs";
import Successstories from "@/app/components/Successstories";
import Workingprofessinal from "@/app/components/Workingprofessional";
import Tshirtsection from "@/app/components/Tshirtsection";
import Head from "next/head";

import { TiStar } from "react-icons/ti";
import Coursefee from "@/app/components/Coursefee";
import Link from "next/link";
export const metadata = {
  title: "Revit MEP Training in Hyderabad | Best MEP Course Institute",
  description:
    "Build industry-ready skills with expert-led Revit MEP training in Hyderabad. Get hands-on projects, certification, and job support from the best MEP institute.",
};
export default function RevitMep() {
  const revitMepFaqs = [
    {
      title: "What is Revit MEP and why is it important for building design?",
      content:
        "Revit MEP is Autodesk’s specialized Building Information Modeling (BIM) software for Mechanical, Electrical, and Plumbing (MEP) systems. It allows engineers and designers to create detailed, coordinated, and efficient system designs within a 3D environment. Revit MEP is a crucial tool for ensuring accurate documentation, smoother collaboration, and error reduction in building design projects.",
    },
    {
      title: "Who should enroll in a Revit MEP course?",
      content:
        "This course is ideal for mechanical, electrical, and plumbing engineers, as well as architects, construction professionals, and anyone involved in building services design. Whether you're a student entering the AEC (Architecture, Engineering, Construction) industry or a seasoned professional looking to upgrade from 2D workflows, Revit MEP will strengthen your skill set.",
    },
    {
      title: "What will I learn in a Revit MEP course?",
      content:
        "A Revit MEP course covers the fundamentals of the software, including creating HVAC, electrical, and plumbing system layouts. You’ll also learn how to create intelligent 3D models, perform clash detection, extract schedules, and generate construction documents. More advanced modules cover workflows for collaboration, energy analysis, and family creation for system components.",
    },
    {
      title: "Is Revit MEP difficult to learn for beginners?",
      content:
        "For beginners, Revit MEP may seem challenging at first because it introduces a new design philosophy (BIM vs. traditional CAD), but structured learning and hands-on practice make it approachable. Most courses begin with interface navigation and basic modeling, so you can build confidence before diving into complex system designs.",
    },
    {
      title: "What is the difference between Revit and Revit MEP?",
      content:
        "Revit is the base platform for BIM, while Revit MEP is a specialized discipline within the software focused on mechanical, electrical, and plumbing systems. Revit MEP contains tools and libraries tailored to MEP engineers, enabling easier system analysis, coordination, and detailed construction-ready documentation compared to the standard architectural Revit tools.",
    },
    {
      title: "How does Revit MEP help with clash detection?",
      content:
        "Revit MEP allows you to perform real-time clash detection during the design phase. You can identify and resolve conflicts between MEP systems and structural or architectural elements before construction starts. This proactive approach minimizes costly on-site modifications and improves collaboration across project teams.",
    },
    {
      title: "Can Revit MEP improve collaboration on large projects?",
      content:
        "Yes! Revit MEP’s BIM-centric environment supports better collaboration by allowing multiple stakeholders — architects, structural engineers, and MEP designers — to work on a shared model. Changes made by one discipline are visible to others in real time, which enhances coordination and reduces miscommunication during project development.",
    },
    {
      title: "What are Revit MEP families, and why are they important?",
      content:
        "In Revit MEP, families are prebuilt or custom components like air terminals, ducts, piping fittings, electrical fixtures, and mechanical equipment. Families contain both geometric data and parametric information, which allows the model to automatically adjust properties like size, material, or behavior when placed in a project. Mastering families improves design flexibility and documentation quality.",
    },
    {
      title: "Does Revit MEP support energy analysis?",
      content:
        "Yes, Revit MEP includes tools for preliminary energy analysis and load calculations, helping MEP designers optimize system performance. By integrating building data and environmental conditions, you can evaluate energy efficiency early in the design process and ensure your designs meet sustainability and code compliance standards.",
    },
    {
      title: "What file formats are used in Revit MEP?",
      content:
        "The primary file format for Revit MEP is .RVT. Additionally, it supports .RFA for families, .DWG for interoperability with AutoCAD, and .IFC (Industry Foundation Classes) for collaborative work with other BIM software. This versatility ensures smooth collaboration and data exchange across different teams and platforms.",
    },
    {
      title: "Can I export Revit MEP models to AutoCAD?",
      content:
        "Yes, Revit MEP models can be exported to AutoCAD-friendly formats like .DWG or .DXF. This is helpful when working with teams still using traditional CAD platforms or when project documentation needs to adhere to AutoCAD-based standards for submission or collaboration.",
    },
    {
      title:
        "Is Revit MEP suitable for both residential and commercial projects?",
      content:
        "Absolutely! Revit MEP is flexible enough to handle a wide range of projects, from small residential buildings to large-scale commercial and industrial facilities. Its parametric modeling capabilities, system analysis tools, and documentation features make it suitable for any size or type of project.",
    },
    {
      title: "Can Revit MEP automate construction documentation?",
      content:
        "Yes, Revit MEP can automatically generate construction-ready documents directly from your 3D model. This includes plans, sections, elevations, equipment schedules, and legends. Any changes made in the model are instantly reflected in the documentation, reducing manual errors and saving time.",
    },
    {
      title: "How does Revit MEP handle system calculations?",
      content:
        "Revit MEP includes built-in calculators for various engineering systems. Whether it’s duct and pipe sizing, air flow rates, or electrical loads, Revit can perform calculations automatically based on the input parameters you define. This ensures more accurate and efficient system design compared to manual methods.",
    },
    // {
    //   title: "Does Revit MEP integrate with other Autodesk products?",
    //   content: "Yes, Revit MEP integrates seamlessly with other Autodesk products like AutoCAD, Navisworks, BIM 360, and 3ds Max. This integration enhances workflow efficiency by enabling smooth transitions between modeling, simulation, visualization, and construction planning."
    // },
    {
      title: "What’s the role of BIM in Revit MEP?",
      content:
        "BIM (Building Information Modeling) is at the core of Revit MEP. It’s not just about creating 3D shapes — BIM means attaching real-world data to every model element, facilitating coordination, scheduling, quantity take-offs, and lifecycle management. Revit MEP ensures that all project stakeholders are working from the same intelligent and up-to-date digital model.",
    },
    {
      title: "Is Revit MEP used worldwide?",
      content:
        "Yes, Revit MEP is used by engineering and construction firms all over the world. It’s a widely accepted industry standard for MEP design, especially in BIM-mandated projects across the US, UK, Canada, Europe, Australia, and many parts of Asia.",
    },
    {
      title: "What are the system requirements for Revit MEP?",
      content:
        "Revit MEP is a resource-intensive application, so it requires a powerful computer. Autodesk recommends at least 16GB RAM, a multi-core processor, dedicated graphics card (NVIDIA or AMD), and a high-speed SSD for optimal performance. Higher specs are recommended for large-scale or complex models.",
    },
    {
      title: "Will Revit MEP certification help me in my career?",
      content:
        "Definitely! Holding an Autodesk-certified credential in Revit MEP shows employers that you’re proficient in the software and understand industry-standard design workflows. This certification can give you a competitive edge when applying for jobs in MEP engineering, architecture, and construction.",
    },
    {
      title: "How can I stay updated on Revit MEP’s latest features?",
      content:
        "Autodesk releases regular updates and new features for Revit MEP, often introducing performance improvements, new tools, and enhanced collaboration features. You can stay current by following Autodesk’s release notes, subscribing to professional BIM communities, and attending webinars or industry conferences.",
    },
  ];

  const revitMepKeywords = [
    "Best Revit MEP course training",
    "Top Revit MEP course training institute in Hyderabad",
    "Revit MEP course online",
    "Revit MEP training in Hyderabad",
    "Revit MEP certification course",
    "Revit MEP for beginners",
    "Revit MEP HVAC course",
    "Revit MEP electrical design course",
    "Revit MEP plumbing course",
    "Best Revit MEP course with projects",
    "Revit MEP BIM training",
    "Revit MEP course with placement assistance",
  ];

  const courseData = {
    Rating: "4.7",
    Reviews: "1162 Reviews",
    coursename: "Revit-MEP-Course",
    Development_Course: "Revit MEP Training in Hyderabad",
    Course_list: [
      "Become expert in Revit MEP for Mechanical, plumbing, and electrical systems",
      "Master BIM workflows for precise 3D modeling with coordination",
      "Work with ducts, pipes, and electrical layouts for real projects",
      "Enhance collaboration with cloud-based Revit tools",
      "Combine Revit with AutoCAD, Navisworks, and BIM 360",
      "Get certified and boost your career in MEP engineering",
    ],
  };
 const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Revit MEP Training in Hyderabad",
  description:
    "Build industry-ready skills with expert-led Revit MEP training in Hyderabad. Get hands-on projects, certification, and job support from the best MEP institute.",
  url: "https://teksacademy.com/courses/best-revit-mep-course-training-institute",

  provider: {
    "@type": "Organization",
    name: "Teks Academy",
    url: "https://teksacademy.com",
    logo:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy_14years.webp",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "5th Floor, Amsri Faust Building, Sarojini Devi Rd, Opposite Pista House",
      addressLocality: "Secunderabad",
      addressRegion: "Telangana",
      postalCode: "500025",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "1800-120-4748",
      contactType: "customer service",
    },
  },

  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: ["Offline", "Online"],
    location: {
      "@type": "Place",
      name: "Teks Academy - Multiple Branches",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad, Vizag, Bangalore",
        addressRegion: "Telangana, Andhra Pradesh, Karnataka",
        addressCountry: "IN",
      },
    },
  },

  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "1162",
  },

  review: [
    {
      "@type": "Review",
      reviewBody:
        "Revit MEP Course at Teks Academy included HVAC design, piping layouts, and electrical schematics. It's the best place to learn MEP modelling with industry-relevant tools and live projects.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Md Yazdani",
      },
    },
    {
      "@type": "Review",
      reviewBody:
        "Teks Academy offers the best Revit MEP training in Hyderabad. Their focus on real-world applications, BIM workflows, and 3D system modelling helped me step into the MEP design industry.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Sanjoy Roy",
      },
    },
    {
      "@type": "Review",
      reviewBody:
        "I joined Revit MEP Certification Training at Teks Academy. The expert guidance, practical assignments, and software tools made me confident in designing and coordinating MEP systems.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Kranthi",
      },
    },
  ],
};


  //  useEffect(() => {
  //       document.title = `${metadata?.title}`;

  //       let metaDescription = document.querySelector('meta[name="description"]');

  //       if (!metaDescription) {
  //         metaDescription = document.createElement('meta');
  //         metaDescription.name = 'description';
  //         document.head.appendChild(metaDescription);
  //       }
  //       metaDescription.content = metadata?.description;
  //     },[metadata?.title, metadata?.description])
  return (
    <>
     <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
      <div>
        <Coursepagebanner courseData={courseData} />
        <Partners />
      </div>
      <section className="section">
        <ul>
          {/* <li>
            <Partnershiptabs />
          </li>
          <li>
            {" "}
            <Tshirtsection />
          </li> */}
          <li>
            {/* paragraph 1 */}
            <div className="main_container mx-auto flex flex-col lg:flex-row items-center py-7 p-1 lg:gap-4">
              {/* Left Side Content */}
              <div className="lg:w-full text-left ">
                <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center  leading-tight">
                  Master the Advanced REVIT MEP Design Course! <br />
                </h2>
                <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  Take your first step into the world of building design with
                  Teks Academy’s REVIT MEP course. Learn Mechanical, Electrical,
                  and Plumbing (MEP) system design using the latest Autodesk
                  Revit tools, guided by industry experts. Our course focuses on
                  real-time project execution and hands-on drafting to prepare
                  you for high-demand engineering and construction roles. With
                  personalized mentorship, flexible online/offline options, and
                  100% placement assistance, we help you become a job-ready MEP
                  professional. Start your journey today with the best MEP
                  course and secure your future in construction technology.
                </div>

                <div className="w-full flex justify-start mt-3 lg:pl-8 2xl:pl-0">
                  <Link
                    href={`/forms/request-call-back${
                      courseData === false
                        ? ""
                        : `?course=${encodeURIComponent(courseData.coursename)}`
                    }`}
                  >
                    <div className="lg:px-8 2xl:px-1 px-2">
                      <button
                        className="bg-[#FE543D]  text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9 
                      2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                  rounded-lg flex justify-center items-center font-normal"
                      >
                        Request Call Back
                      </button>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Right Side Image */}
              {/* <div className="lg:w-1/2 flex justify-center">
                  <img
                    src={aws1}
                    alt="AWS & DevOps Training"
                    className="w-full max-w-md rounded-lg shadow-lg"
                  />
                </div> */}
            </div>
          </li>

          <li>
            <Excel />
          </li>
          <li>
            <Nutshell courseData={courseData} />
          </li>

          <li>
            {/* paragraph 2 */}
            <div className="main_container flex flex-col py-7 lg:gap-4 p-1  mx-auto ">
              <div>
                <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center leading-tight">
                  Learn Skills with the Top MEP Course in Hyderabad!
                </h2>
              </div>
              <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Step into the future of building design by skilling up yourself
                in an advanced MEP course in Hyderabad. Our REVIT MEP curriculum
                is built for enthusiastic learners like you, who want to upgrade
                their skills in 2025 with BIM-based MEP design. From basic
                layout creation to advanced HVAC, electrical, and plumbing
                systems, you will learn everything hands-on with real-time
                simulations. We also offer you the internship support, career
                guidance, and flexible classes to ensure your success. Become a
                certified MEP designer and increase your chances of working with
                top construction firms in India and abroad. Enroll now in our
                top REVIT MEP course in Hyderabad and lead the design
                revolution.
              </div>
              <div className="w-full flex justify-start lg:pl-8 2xl:pl-0">
                <Link
                  href={`/discover/contact-us?course=${encodeURIComponent(
                    courseData?.coursename || ""
                  )}`}
                >
                  <div className="lg:px-8 2xl:px-1 px-2">
                    <button
                      className="bg-[#FE543D]  text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9 
                      2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                  rounded-lg flex justify-center items-center font-normal"
                    >
                      Contact Us
                    </button>
                  </div>
                </Link>
              </div>
            </div>
          </li>
          <li>
            <Workingprofessinal courseData={courseData} />
          </li>
          <li>
            <Hiringcompanies courseData={courseData}/>
          </li>
          <li>
            {/* paragraph 3*/}
            <div className="main_container flex flex-col py-7 lg:gap-4 p-1  mx-auto ">
              <div>
                <h3 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center  leading-tight">
                  Build a High-Paying Career with REVIT MEP Training!
                </h3>
              </div>
              <div className="text-left text-xl ">
                <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  <a
                    href="https://teksacademy.com/"
                    className="text-[#2A619D]  hover:border-b-2  hover:border-[#2A619D] "
                  >
                    Teks Academy
                  </a>{" "}
                  offers industry-focused REVIT MEP training that prepares you
                  to work in the booming construction, HVAC, and infrastructure
                  sectors. With the increasing demand for skilled BIM engineers
                  and MEP designers, now is the perfect time to master Revit
                  MEP. Our expert trainers help you learn HVAC layouts,
                  electrical routing, plumbing systems, and clash detection -
                  all with real-world project exposure. Join us today to gain
                  practical skills, confidence, and job opportunities. Build
                  your technical portfolio and become an in-demand engineer with
                  the most advanced MEP course in Hyderabad.
                </div>
              </div>
              <div className="mt-3 mb-3 flex justify-start text-start xs:pl-42 md:pl-6 lg:pl-0">
                <Link
                  href={`/forms/syllabus?course=${encodeURIComponent(
                    courseData.coursename || ""
                  )}`}
                >
                  <button
                    className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9
                      2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                  rounded-lg flex justify-center items-center font-normal"
                  >
                    Download&nbsp;Syllabus
                  </button>
                </Link>
              </div>
            </div>
          </li>
          <li>
            <Successstories />
          </li>
          <li>
            <Coursefee courseName={courseData.coursename} cardSection={false} />
          </li>
          <li>
            <Accordian data={revitMepFaqs} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-revit-mep-course-training-institute"
              terms={revitMepKeywords}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
