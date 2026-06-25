import Accordian from "@/app/components/Accordian";
import Coursepagebanner from "@/app/components/Coursepagebanner";
import Excel from "@/app/components/Excel";
import Hiringcompanies from "@/app/components/Hiringcompanies";
import MostSearchedTerms from "@/app/components/MostSearchedTerms";
import Nutshell from "@/app/components/Nutshell";
import Partners from "@/app/components/Partners";
import Partnershiptabs from "@/app/components/Partnershiptabs";
import Workingprofessinal from "@/app/components/Workingprofessional";
import Successstories from "@/app/components/Successstories";
import Tshirtsection from "@/app/components/Tshirtsection";
import Coursefee from "@/app/components/Coursefee";
import { TiStar } from "react-icons/ti";

import Head from "next/head";
import Link from "next/link";
export const metadata = {
  title: "Medical Coding Institute in Hyderabad | Best Training Academy",
  description:
    "Join the best Medical Coding institute in Hyderabad with expert trainers, CPC-focused training, real-time practice, online classes, and 100% placement support.",
};
export default function medicalCoding() {
  const medicalMostSearched = [
    "billing and coding courses online",
    "medical billing classes",
    "medical coding classes",
    "medical coding classes online",
    "medical coding course",
    "medical coding training",
    "online medical billing and coding certification programs",
    "online medical coding courses",
    "medical coding training institute",
    "medical coding classes near me",
    "medical coding institute",
    "medical coding training in hyderabad",
    "medical coding institute in hyderabad",
    "medical coding course in hyderabad",
    "best medical coding institute in hyderabad",
    "top medical coding institute in hyderabad",
    "medical coding training institutes in hyderabad",
    "best medical coding training institute in hyderabad",
    "medical coding training online",
  ];
  const courseData = {
    Rating: "4.6",
    Reviews: "1529 Reviews",
    coursename: "Medical-Coding-Course",
    Development_Course: "Medical Coding Institute in Hyderabad – Best Institute for CPC Coaching",
    Course_list: [
      "Learn ICD-10, CPT, and HCPCS Coding Guidelines",
      "Get expert in Medical Billing, Insurance, and Claim Processing",
      "Understand HIPAA Compliance & Healthcare Regulations",
      "Work with EHR Systems & Real-World Case Studies",
      "Develop Expertise in Diagnosis & Procedural Coding",
      "Gain Hands-on Training with Industry-Standard Tools",
    ],
  };
  const medicalCodingFaq = [
    {
      title: "What is the TEKS Academy Medical Coding course?",
      content:
        "The TEKS Academy Medical Coding course is designed to train students in medical terminology, coding guidelines, and healthcare billing processes to prepare them for a career in medical coding.",
    },
    {
      title: "Who is this course suitable for?",
      content:
        "This course is ideal for healthcare professionals, graduates from life sciences backgrounds, and individuals looking to enter the medical coding industry.",
    },
    {
      title: "What topics are covered in the course curriculum?",
      content:
        "The curriculum includes medical terminology, ICD-10, CPT, HCPCS coding, insurance billing, and compliance with healthcare regulations.",
    },
    {
      title: "Is this course accredited?",
      content:
        "Yes! The course is accredited and follows industry standards to ensure students receive high-quality training aligned with healthcare coding requirements.",
    },
    {
      title: "Are there any exams or assessments during the course?",
      content:
        "Yes, students are required to take assessments, quizzes, and a final certification exam to validate their coding proficiency.",
    },
    {
      title: "What certification can I earn upon completion of the course?",
      content:
        "Upon successful completion, students receive a Medical Coding certification recognized by healthcare organizations and employers.",
    },
    {
      title:
        "Are there any scholarships or financial aid options available for the TEKS Academy Medical Coding course?",
      content:
        "TEKS Academy offers financial aid options, scholarships, and flexible payment plans for eligible students.",
    },
    {
      title: "What are the career opportunities after completing this course?",
      content:
        "Graduates can work as Medical Coders, Medical Billing Specialists, Health Information Technicians, and Compliance Auditors in hospitals, clinics, and insurance companies.",
    },
    {
      title:
        "Are there any job placement assistance services available after completing the medical coding course?",
      content:
        "Yes! TEKS Academy provides job placement assistance, resume-building support, and interview preparation sessions to help students secure medical coding jobs.",
    },
    {
      title: "Can I get a demo for the medical coding course Program?",
      content:
        "Yes! You can schedule a free demo session to learn more about the course structure, teaching methodology, and career opportunities.",
    },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Medical Coding Institute in Hyderabad – Best Institute for CPC Coaching",
    description:
      "We are a leading Medical Coding Institute in Hyderabad providing CPC Coaching, AAPC training, practical medical coding sessions, and 100% placement assistance. Our training programs include inpatient coding, outpatient coding, ICD-10, CPT, HCPCS, and real-time project practice designed for students and job seekers.",
    url: "https://teksacademy.com/courses/best-medical-coding-course-training-institute",

    provider: {
      "@type": "Organization",
      name: "Teks Academy",
      url: "https://teksacademy.com/courses/best-medical-coding-course-training-institute",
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
      ratingValue: "4.9",
      reviewCount: "2562",
    },

    review: [
      {
        "@type": "Review",
        reviewBody:
          "Teks Academy's Medical Coding Certification Course covered ICD-10, CPT, HCPCS, and medical billing, offering practical training with real-world case studies, ensuring a strong foundation in healthcare coding.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Santhosh Raj",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "The Medical Coding Course at Teks Academy covered ICD-10, CPT, and HCPCS Coding, preparing me for the AAPC CPC Certification and a career in the healthcare industry.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Anusha K",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "The Medical Coding Training in Hyderabad provided real-world case studies, HIPAA compliance knowledge, and hands-on coding practice, making it industry-focused and job-oriented.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Shourya",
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
            <Tshirtsection />
          </li> */}
          <li>
            <div className="flex flex-col p-1 py-7 gap-3 main_container mx-auto ">
              <div className="flex justify-start lg:justify-center">

                <h2 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
                  Learn from The Best Medical Coding Training Institute in
                  Hyderabad!
                </h2>
              </div>
              <div className="flex space-y-4">
                <div className="text-left text-xl ">
                  <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    Medical Coding is revolutionizing the healthcare industry.
                    Learning it can be a challenging part for you. But choosing
                    the best medical coding institute can make your learning
                    journey simple. To compete for the present medical coding
                    program is solely learned from tutorials with a focus on
                    shaping one to becoming a health professional in future.
                  </div>
                  <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    So that you have a relevant curriculum, introducing the
                    acquisition of practical experience about medical
                    terminology, coding guidelines, and compliance standards.
                    Learn from expert trainers through interactive classes
                    either online or offline and have the liberty to study
                    anywhere, anytime. This will enable you to clear the
                    certification like CPC (Certified Professional Coder) and
                    facilitate more career options in the healthcare sector.
                  </div>
                </div>
              </div>
              <div className="w-full flex justify-start   lg:pl-8 2xl:pl-0">
                <Link
                  href={`/forms/request-call-back${courseData === false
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
          </li>
          <li>
            <Excel />
          </li>
          <li>
            <Nutshell courseData={courseData} />
          </li>
          <li>
            <div className="flex flex-col py-7 p-1   main_container mx-auto ">
              <div className="flex justify-start lg:justify-center">

                <h2 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
                  Become a Certified Medical Coder<br></br> Your Path to
                  Success!{" "}
                </h2>
              </div>
              <div className="flex space-y-3">
                <div className="text-left text-xl">
                  <div className="text-justify   xs:p-2 3xl:leading-9 md:justify-start font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    Medical coding is the <span className="text-blue-600 font-normal"><Link href={"https://teksacademy.com/blogs/why-is-medical-coding-Important"}>fastest-growing career in the
                      healthcare industry.</Link></span>  While learning the subject makes one an
                    expert, being certified distinguishes one further from the
                    competition. With rising demand for certified coders, the
                    Medical Coding Course will give you the latest skills in
                    ICD-10, CPT, and HCPCS coding. You'll also learn about
                    insurance claims, reimbursement processes, and HIPAA
                    compliance- all preparing you for work in the industry.
                    Hospitals, insurance companies, and healthcare firms are
                    hiring certified and skilled coders in-demand, thus making
                    this a recession-proof choice of career. Whether you are a
                    beginner or a healthcare professional looking to upskill,
                    choosing the best medical coding course with certification
                    will open doors to high-paying job opportunities.
                  </div>
                </div>
              </div>
              <div className="w-full flex justify-start  mt-2 lg:pl-8 2xl:pl-0">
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
            <Hiringcompanies courseData={courseData} />
          </li>
          <li>
            <div className="flex flex-col py-7 p-1 main_container mx-auto ">
              <div className="flex justify-start lg:justify-center">

                <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
                  Medical Coding Training with 100% Placement Assistance!
                </h3>
              </div>
              <div className="flex space-y-6">
                <div className="text-left text-xl">
                  <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <span className="text-blue-600 font-normal"><Link href={"https://teksacademy.com/"}> Teks Academy</Link></span>


                    &nbsp; – the best medical coding training institute in
                    Hyderabad is committed to providing 100% job assistance to
                    ensure you step into the professional world with confidence.
                    Our training program includes industry-focused seminars,
                    job-ready skills, and mock interviews to enhance your
                    interview performance. We also have tie-ups with leading
                    hospitals, insurance companies, and healthcare providers to
                    help you secure top positions like:
                  </div>
                  <div className="text-left lg:text-xl  xs:pl-2 3xl:leading-9 font-medium sm:px-4 md:px-6 lg:px-0 xs:text-[1rem] xl:text-xl 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    We focus on practical learning over theory, also ensures you
                    to gain in-depth knowledge and make you job ready through:
                  </div>
                  <span className="flex flex-row items-center   xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Medical Coder
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Certified Professional Coder (CPC)
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Health Information Technician{" "}
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Medical Records Analyst
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Coding Auditor
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Insurance Claims Specialist
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Revenue Cycle Analyst{" "}
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Medical Billing Specialist
                  </span>
                </div>
              </div>
              <div className=" mb-5 flex justify-left mt-7 text-center xs:pl-4 md:pl-6 lg:pl-0">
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
            {" "}
            <Coursefee courseName={courseData.coursename} cardSection={false} />
          </li>
          <li>
            <Accordian data={medicalCodingFaq} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-medical-coding-course-training-institute"
              terms={medicalMostSearched}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
