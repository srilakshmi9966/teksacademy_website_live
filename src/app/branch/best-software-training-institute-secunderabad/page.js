import AboutTeks from "@/app/components/AboutTeks";
import Accordion from "@/app/components/Accordian";
import Awards from "@/app/components/Awards";
import Blog from "@/app/components/Blog";
import Branchname from "@/app/components/Branchname";
import CourseDetails from "@/app/components/CourseDetails";
import Excel from "@/app/components/Excel";
import FeaturedIn from "@/app/components/FeaturedIn";
import Gallery from "@/app/components/Gallery";
import Iitguwathi from "@/app/components/Iitguwathi";
import Nutshell from "@/app/components/Nutshell";
import Successstories from "@/app/components/Successstories";
import { title } from "process";

const python =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/python.webp";
const fullstack =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/fullstack.webp";
const data_science =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_science.webp";
const data_analytics =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_analytics.webp";
const sap =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/sap.webp";
const medical_coding =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/medical_coding.webp";
const software_tools =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/software_tools.webp";
const Multimedia =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/multimedia.webp";
const aws_dev =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp";
const digital_Marketing =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/digital_Marketing.webp";
const banking_service =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/banking-service.webp";
const pmp_course =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/pmp/project-management.webp";

export const metadata = {
  title: "Best Software Training Institute in Secunderabad",
  description:
    "Get certified software training at Teks Academy Secunderabad. Projects & placement help.",
};
const secunderabadFaqs = [
  {
    title: "Which is the best Data Science training institute in Secunderabad?",
    content:
      "Teks Academy Secunderabad is one of the best institutes for Data Science training. The course includes Python, Machine Learning, and real-time projects with 100% placement support, helping students build a strong career in the data analytics field.",
  },
  {
    title:
      "What is the duration of the Data Science course at Teks Academy Secunderabad?",
    content:
      "The Data Science course at Teks Academy Secunderabad usually lasts 4 to 6 months and includes hands-on training, live projects, and personalized mentor guidance for every student.",
  },
  {
    title:
      "Which is the best Full Stack Python training institute in Secunderabad?",
    content:
      "Teks Academy Secunderabad offers the most practical Full Stack Python course covering Python, Flask, HTML, CSS, JavaScript, and MySQL. Students get hands-on project exposure and placement assistance with local Hyderabad tech companies near Parade Grounds and Trimulgherry, ensuring real-world experience and job readiness.",
  },
  {
    title: "What topics are covered in the Full Stack Python course?",
    content:
      "Teks Academy covers Python, Django, HTML, CSS, JavaScript, and MySQL in its Full Stack Python training to help students master both front-end and back-end skills.",
  },
  {
    title: "Where can I learn Full Stack Java in Secunderabad?",
    content:
      "Teks Academy provides the best Full Stack Java training in Secunderabad with modules like Core Java, Spring Boot, Hibernate, and Angular. The program is designed for both beginners and professionals seeking Java development jobs.",
  },
  {
    title: "Does Teks Academy Secunderabad offer placement support?",
    content:
      "Yes, Teks Academy Secunderabad provides full placement assistance, mock interviews, and job referrals with top IT companies across Hyderabad and India.",
  },
  {
    title:
      "Which institute provides the best Digital Marketing training in Secunderabad?",
    content:
      "Teks Academy offers the most practical Digital Marketing course in Secunderabad with training in SEO, Google Ads, Social Media Marketing, and Analytics — all with live campaigns and real-time case studies.",
  },
  {
    title:
      "Can beginners learn Digital Marketing at Teks Academy Secunderabad?",
    content:
      "Yes, even beginners can easily learn Digital Marketing at Teks Academy. The trainers guide students step-by-step through practical modules and real-world projects.",
  },
  {
    title: "What are the best AWS & DevOps courses in Secunderabad?",
    content:
      "Teks Academy offers AWS & DevOps training with hands-on cloud deployment, CI/CD pipeline setup, and real-time infrastructure management, designed for IT professionals seeking cloud careers.",
  },
  {
    title: "Is Teks Academy Secunderabad good for Multimedia courses?",
    content:
      "Yes, Teks Academy Secunderabad is one of the best places to learn Multimedia with training in Photoshop, Illustrator, After Effects, and 3D design for students passionate about creativity and animation.",
  },
];

const Secunderabad = () => {
  const branchData = {
    Branch: " Secunderabad",
    Rating: "5.0",
    Reviews: "2218 Reviews",
    title: "Best Software Training Institute in  Secunderabad",
    about:
      "Welcome to Teks Academy at Secunderabad – the Twin City of Telangana! It has now become home to another premier software training institute in the region. This beautiful Bhagyanagar is famous for its rich history, culture and traditions along with the bustling commercial activities. With the rise of the IT sector, numerous training institutes have set up their bases here, attracting students eager to master programming languages, IT technologies, and trending software courses.",
  };
  const courselist = [
    {
      id: 1,
      vectorimg: python,
      course: "Full Stack Python",
      course_content:
        "This advanced Python full stack course in Secunderabad covers Python fundamentals, Django and Flask, database management, and client-side technologies. The Python course in Secunderabad ranks among the top IT courses in 2025.",
      coursetime: "New Batch Starts On ",
      cousedate: "Date :11/02/2026",
      branch: "Secunderabad",
      courselink:
        "/courses/best-full-stack-python-development-course-training-institute",
    },
    {
      id: 2,
      vectorimg: fullstack,
      course: "Full Stack Java",
      course_content:
        "The best full-stack Java course in Secunderabad is an intensice program covers front-end and back-end development with Java, Spring, Hibernate, Angular, React, and more. Teks Academy, a top institute in India, makes you a Java full stack expert.",
      coursetime: "New Batch Starts On ",
      cousedate: "Date :11/02/2026",
      branch: "Secunderabad",
      courselink:
        "/courses/best-full-stack-java-development-course-training-institute",
    },
    {
      id: 3,
      vectorimg: data_science,
      course: "Data Science",
      course_content:
        "The best data analytics course in Secunderabad covers data visualization, statistical analysis, and data mining using industry tools and software. Placement support, industrial training, and mock interviews ensure top job opportunities.",
      coursetime: "New Batch Starts On ",
      cousedate: "Date :11/02/2026",
      branch: "Secunderabad",
      courselink: "/courses/best-data-science-course-training-institute",
    },
    {
      id: 4,
      vectorimg: aws_dev,
      course: "AWS & DevOps",
      course_content:
        "This program equips you to deploy, manage, and scale applications on AWS. The best AWS and DevOps course in Secunderabad offers experiential learning from industry experts, including CI/CD pipelines and infrastructure.",
      coursetime: "New Batch Starts On ",
      cousedate: "Date :11/02/2026",
      branch: "Secunderabad",
      courselink: "/courses/best-awsplusdevops-course-training-institute",
    },
    {
      id: 5,
      vectorimg: digital_Marketing,
      course: "Digital Marketing",
      course_content:
        "Teks Academy – The best digital marketing institute in Secunderabad offers a comprehensive program covering SEO, social media, content marketing, email campaigns, and more. This course helps you learn advanced skills needed for 2025.",
      coursetime: "New Batch Starts On ",
      cousedate: "Date :11/02/2026",
      branch: "Secunderabad",
      courselink: "/courses/best-digital-marketing-course-training-institute",
    },
    {
      id: 6,
      vectorimg: sap,
      course: "SAP FICO",
      course_content:
        "Teks Academy’s SAP FICO course in Secunderabad covers financial accounting and controlling, including General Ledger, Accounts Payable/Receivable, Asset and Cost Center Accounting. Learn from expert trainers and become an SAP expert.",
      coursetime: "New Batch Starts On ",
      cousedate: "Date :10/02/2026",
      branch: "Secunderabad",
      courselink:
        "/courses/best-sap-fico-finance-and-controlling-course-training-institute",
    },
    {
      id: 7,
      vectorimg: Multimedia,
      course: "Multimedia",
      course_content:
        "Teks Academy’s Multimedia course in Hyderabad covers Graphic Design, Video Editing, 3D Animation, and Motion Graphics with hands-on training in Photoshop, Illustrator, After Effects, and Blender, preparing you for a career in digital media.",
      coursetime: "New Batch Starts On ",
      cousedate: "Date :10/02/2026",
      branch: "Secunderabad",
      courselink: "/courses/best-Multimedia-course-training-institute",
    },
    {
      id: 8,
      vectorimg: medical_coding,
      course: "Medical Coding",
      course_content:
        "This course provides industry-ready skills and career prospects in healthcare, backed by comprehensive training. With the best medical coding course in Secunderabad, we assist students in their transition to professional roles.",
      coursetime: "New Batch Starts On ",
      cousedate: "Date :10/02/2026",
      branch: "Secunderabad",
      courselink: "/courses/best-medical-coding-course-training-institute",
    },
    {
      id: 9,
      vectorimg: banking_service,
      course: "BFSI",
      course_content:
        "Master the core of Banking, Finance, and Insurance with the top BFSI course in Secunderabad. The program covers banking operations, financial markets, and insurance fundamentals. Includes placement support, mock interviews, and hands-on industry training.",
      coursetime: "New Batch Starts On ",
      cousedate: "Date :10/02/2026",
      branch: "Secunderabad",
      courselink: "/courses/banking-financial-services-and-insurance-course",
    },

    {
      id: 10,
      vectorimg: pmp_course,
      course: "PMP",
      course_content:
        "Gain project management expertise in leadership,risk control, and team handling. Learn communication, governance, and conflict resolution through real-world simulations. Get expert-led training with 100% placement support and step into leadership roles confidently.",
      coursetime: "New Batch Starts On ",
      cousedate: "Date :10/02/2026",
      branch: "Secunderabad",
      courselink: "/courses/project-management-certification-course",
    },
  ];
  const secunderabadgallery = [
    {
      id: 1,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/1.webp",
    },
    {
      id: 2,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/2.webp",
    },
    {
      id: 3,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/3.webp",
    },
    {
      id: 4,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/4.webp",
    },
    {
      id: 5,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/5.webp",
    },
    {
      id: 6,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/6.webp",
    },
    {
      id: 7,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/7.webp",
    },
    {
      id: 8,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/8.webp",
    },
    {
      id: 9,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/9.webp",
    },
    {
      id: 10,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/10.webp",
    },
    {
      id: 11,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/11.webp",
    },
    {
      id: 12,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/12.webp",
    },
    {
      id: 13,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/13.webp",
    },
    {
      id: 14,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/secunderabad/14.webp",
    },
    {
      id: 15,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image10.webp",
    },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Teks Academy",
    image:
      "https://teksacademy.com/_next/image?url=https%3A%2F%2Fteksacademynewwebsite.s3.ap-south-1.amazonaws.com%2Fassets%2Fimg%2Fcontactusimg%2FSecunderabad.webp&w=1080&q=75",
    "@id": "",
    url: "https://teksacademy.com/branch/best-software-training-institute-secunderabad",
    telephone: "+91 6305459989",
    priceRange: "30000",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "H.no: 9-1-127/4, Flat No: 501 & 502, 5th Floor, Amsri Faust Building, S.D. Road, Secunderabad",
      addressLocality: "Secunderabad",
      postalCode: "500025",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 17.4411082,
      longitude: 78.4999186,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "18:30",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Branchname branchData={branchData} />
      <div>
        <section className="section">
          <ul>
            <li>
              <CourseDetails courselist={courselist} />
            </li>
            {/* <li>
              <Iitguwathi />
            </li> */}
            <li>
              <Excel />
            </li>
            <li>
              <AboutTeks />
            </li>
            <li>
              <Nutshell courseData={false} />
            </li>
            <li>
              <Successstories />
            </li>
            <li>
              <Awards />
            </li>
            <li>
              <Gallery galleryData={secunderabadgallery} />
            </li>

            <li>
              <FeaturedIn />
            </li>
            {/* <li><Blog /></li> */}
            <li>
              <div className="main_container ">
                <div className="flex justify-center items-center w-full">
                  <div className="mt-6 relative flex flex-col items-center">
                    <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                      <span className="text-[#2A619D]">Explore&nbsp;</span>
                      <span>Secunderabad Branch</span>
                    </div>
                    <svg
                      className="absolute top-[1.7rem] lg:top-[2rem] xl:top-[2.2rem] w-10/12 h-auto" // Increased width and height
                      viewBox="0 0 110 12"
                    >
                      <path
                        d="M0 10 Q110 -4 190 30"
                        stroke="orangered"
                        strokeWidth="0.5"
                        fill="transparent"
                        strokeLinecap="square"
                      />
                    </svg>
                  </div>
                </div>
                <div className="flex flex-col lg:flex-row w-full pt-0 lg:pt-10 pb-10  gap-x-2">
                  <div className="text-justify w-full flex flex-col p-3 px-5 gap-3 lg:w-1/2">
                    <div className="3xl:leading-9 font-light text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                      Want to learn top tech courses the smart way? Come to Teks
                      Academy - the top software training institute in India
                      offering advanced IT training in Secunderabad. This city
                      is known for its growing tech people and solid learning
                      culture, making it a great place for IT students. Our
                      Secunderabad branch gives you the best of both worlds –
                      offline and online classes, hands-on internships, and
                      job-ready certifications.
                    </div>
                    <div className="3xl:leading-9 font-light text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                      We train you in best courses like Digital Marketing, Full
                      Stack Java, Python, and more 30+ advanced courses, using
                      simple methods and real-world practice. The area is easily
                      reachable, filled with students, and buzzing with learning
                      energy. So if you are dreaming of a career in software,
                      Teks Academy Secunderabad is where you should begin. Learn
                      from experts, gain real skills, and step into your future
                      with confidence.
                    </div>
                  </div>
                  <div className="h-[450px] w-full lg:w-1/2 px-5 p-3">
                    {/* <div className="hidden md:block w-1/2  md:w-1/2 h-[400px] md:h-[400px] rounded-lg"> */}
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.386878947812!2d78.49759737390727!3d17.441187501255552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9b897e76455f%3A0xf7c268ee0c8a2f80!2sTeks%20Academy%20-%20It%20%26%20non%20it%20courses%20training%20institute.!5e0!3m2!1sen!2sin!4v1746622907484!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </div>
            </li>
            <Accordion data={secunderabadFaqs} />
          </ul>
        </section>
      </div>
    </>
  );
};
export default Secunderabad;
