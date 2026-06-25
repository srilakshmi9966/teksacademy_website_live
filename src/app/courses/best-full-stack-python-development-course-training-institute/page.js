import Accordian from "@/app/components/Accordian";
import Coursepagebanner from "@/app/components/Coursepagebanner";
import Excel from "@/app/components/Excel";
import Hiringcompanies from "@/app/components/Hiringcompanies";
import MostSearchedTerms from "@/app/components/MostSearchedTerms";
import Nutshell from "@/app/components/Nutshell";
import Partners from "@/app/components/Partners";
import Partnershiptabs from "@/app/components/Partnershiptabs";
import Successstories from "@/app/components/Successstories";
// import Workingprofessinal from '@/app/components/Workingprofessional';
import Tshirtsection from "@/app/components/Tshirtsection";
import Workingprofessional from "@/app/components/Workingprofessional";
import Coursefee from "@/app/components/Coursefee";
import Image from "next/image";
import { BsCheck2Circle } from "react-icons/bs";
const p1 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/p1.webp";
const p2 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/p2.webp";
const p3 =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/courses/p3.webp";
const correcticon =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/coursepage/correcticon.webp";

import Head from "next/head";
import { TiStar } from "react-icons/ti";
import Link from "next/link";

export const metadata = {
  title: "Python Training in Hyderabad | Full Stack Python Course Institute",
  description:
    "Get the best Python training in Hyderabad with our Full Stack Python course covering front-end, back-end, real-time projects, and 100% placement support. Enroll now.",
};
export default function FullStackPython() {
  const pythonMostSearched = [
    "Python Full Stack Training in Hyderabad",
    "Full stack python developer course in hyderabad",
    "Full Stack Python Course Online & Offline Training Hyderabad",
    "Best full stack python course in Hyderabad",
    "Full Stack Python Training Institute in Hyderabad",
    "full stack python training in ameerpet",
    "Best python training institute near me",
    "Full stack python course in hyderabad",
    "Full stack python course",
    "Python training institute in hyderabad",
    "top 10 python training institute in hyderabad",
    "Full stack developer course in hyderabad",
    "Best python full stack developer course",
    "python online course in hyderabad",
    "python training in hyderabad with placement",
    "python institute in hyderabad",
    "best python institute in hyderabad",
    "full stack python developer course",
  ];
  const courseData = {
    Rating: "5.0",
    Reviews: "2326 Reviews",
    coursename: "Full-Stack-python",
    Development_Course: "Full Stack Python Training in Hyderabad ",
    Course_list: [
      "Learn Django, Flask, and more latest frameworks",
      "Build real-world projects with practical experience",
      "Work with SQL, MongoDB, and cloud deployment",
      "Develop RESTful APIs and automate workflows",
      // "Get IIT Guwahati certification for better job prospects",
      "Crack interviews with our career guidance & mock tests",
    ],
  };
  const pythonFaq = [
    {
      title: "Why is the Full Stack Python course in high demand?",
      content:
        "Full Stack Python is in high demand because it combines front-end and back-end skills, helping you build complete web applications. With Python being widely used in AI, data science, and automation, learning it opens doors to multiple career paths in the tech world.",
    },
    {
      title: "What is the future after learning a Full Stack Python course?",
      content:
        "The future after learning a Full Stack Python course is bright and full of opportunities. With companies increasingly relying on web applications, AI, and automation, Full Stack Python Developers are in high demand. This skill opens doors to diverse career roles, strong job security, and excellent long-term growth in the tech industry.",
    },
    {
      title: "Which institute is best to learn a Full Stack Python course?",
      content:
        "Teks Academy is one of the best institutes to take Full Stack Python training in Hyderabad. The institute offers hands-on learning through real-time projects, expert guidance from industry professionals, and excellent placement support, ensuring students gain the skills and confidence needed to become job-ready Full Stack Python Developers.",
    },
    {
      title: "Can I learn Python without any coding background?",
      content:
        "Yes, you can definitely take a Python course even if you don’t know coding. Python is beginner-friendly with simple syntax and easy-to-understand concepts. Many institutes, like Teks Academy, start with the basics and gradually build your coding skills, helping you confidently learn programming and develop real-world applications step by step.",
    },
    {
      title:
        "What salary can I expect after completing a Full Stack Python course?",
      content:
        "Freshers who complete a Python Full Stack Developer course in Hyderabad can expect a salary of ₹4 to ₹6 LPA. With experience, strong coding skills, and project exposure, professionals can earn ₹8–12 LPA. In metro cities across India, experienced developers can secure even higher packages due to the growing tech demand",
    },
    {
      title:
        "Will AI reduce job opportunities for Python developers? Can I still learn a Full Stack Python Developer course?",
      content:
        "No, AI will not reduce job opportunities — it will actually create more. Python is the key language for AI, machine learning, and web development. Learning a Full Stack Python Developer course now is a smart choice, as it offers strong career growth in both AI and software development fields.",
    },
    {
      title: "What is the fee and duration of a Full Stack Python course?",
      content:
        "The Full Stack Python course fee generally ranges between ₹35,000 and ₹60,000, depending on the institute and training mode. Among the top 10 Python training institutes in Hyderabad, Teks Academy stands out as the best option. It offers affordable fees, real-time project training, expert mentorship, and strong placement support, giving students the perfect blend of quality, practical learning, and job opportunities.",
    },
    {
      title: "What topics are covered in a Full Stack Python developer course?",
      content:
        "A Full Stack Python Developer course covers everything from front-end to back-end technologies, including HTML, CSS, JavaScript, React, Python, Django, MySQL, Git, and deployment tools. Through real-time projects, you’ll gain the skills to design, develop, and deploy complete web applications, becoming a highly skilled and job-ready developer.",
    },
    {
      title: "How can I become a full-stack developer step by step?",
      content:
        "To become a full-stack developer, start with Python basics, then learn HTML, CSS, and JavaScript for the front-end. Move to Django or Flask for back-end, and practice real-time projects with Git. Focus on gaining strong skills and knowledge through the best Python course, which helps you become career-ready and confident.",
    },
    {
      title: "What kind of jobs can I get after learning Full Stack Python?",
      content:
        "You can work as a Python Developer, Full Stack Developer, Backend Engineer, or Software Developer after completing a Full Stack Python course. Many IT companies and startups hire skilled Python professionals. Teks Academy provides job-oriented Full Stack Python training in Hyderabad, focusing on real-time projects and placement support to help students build strong career opportunities.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Python Training in Hyderabad",
    description:
      "Comprehensive Full Stack Python Training in Hyderabad covering Python programming, Django, front-end technologies, API development, databases, and deployment with 100% placement support.",
    url: "https://teksacademy.com/courses/best-full-stack-python-development-course-training-institute",

    provider: {
      "@type": "Organization",
      name: "Teks Academy",
      url: "https://teksacademy.com/courses/best-full-stack-python-development-course-training-institute",
      logo: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy_14years.webp",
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
      ratingValue: "5.0",
      reviewCount: "2326",
    },

    review: [
      {
        "@type": "Review",
        reviewBody:
          "As a fresher, I was nervous about starting my IT journey, but Teks Academy made it easy and motivating. I enrolled in the Python + Web Development combo and quickly gained confidence to start applying for jobs. The teaching is clear and practical.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Student Review",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "One of the best Python Full Stack development training institutes in Hyderabad. The classes are flexible, and the instructors are always ready to clarify doubts.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Nandu",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "I am pursuing the Python Full Stack Developer course at Teks Academy. The trainer provided excellent guidance and helped me build strong coding skills. His teaching style is clear, practical, and very effective.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Naresh Bandaru",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div>
        <Coursepagebanner courseData={courseData} />
        <Partners />
        <section className="section">
          <ul>
            {/* <li>
              <Partnershiptabs />
            </li>
            <li>
              <Tshirtsection />
            </li> */}
            <li>
              {/* paragraph 1 */}
             <div className="flex flex-col py-6 gap-4 mx-auto main_container">
  <div className="flex flex-col gap-y-4">
    <div className="grid grid-cols-1  gap-4">

      {/* Left Content */}
      <div className="px-2 text-justify font-light sm:px-4 md:px-3 lg:px-0 text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">

        <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] pb-2 3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
          Python Training Overview
        </h3>

        <div className="text-justify xs:p-1 3xl:leading-9 font-light sm:px-1 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
           Our Python training in Hyderabad is designed for learners who want to build strong programming and full stack development skills.{" "}
          <span className="text-blue-600 font-normal">
            <Link href={"/"}></Link>
          </span>{" "}
          The course begins with Python basics and gradually moves into advanced concepts, helping students understand real-world applications with clarity. You will learn core Python, front-end fundamentals, Django, Flask, API integration, databases, and deployment practices used by leading tech companies. This Python course in Hyderabad follows a practical and project-oriented approach, ensuring every learner gains confidence in writing code, building web applications, and solving logical problems. The curriculum is updated based on industry needs and guided by experienced trainers who bring hands-on expertise. Whether you are a fresher or a working professional looking to upskill, this training gives you the foundation required for a strong IT career. The combination of structured learning and real-time projects makes our program one of the most trusted Python classes in Hyderabad.
        </div>

        {/* CTA */}
        <div className="w-full flex justify-center xs:justify-start lg:pl-1 2xl:pl-0">
          <Link
            href={`/discover/contact-us?course=${encodeURIComponent(
              courseData?.coursename || ""
            )}`}
          >
            <div className="lg:px-2 2xl:px-1 mt-8 mb-5 text-start">
              <button
                className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px] 2xl:h-9
                2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem]
                3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                rounded-lg flex justify-center items-center font-normal"
              >
                Contact Us
              </button>
            </div>
          </Link>
        </div>

      </div>

      {/* Right Side (Optional Image – same Python slot) */}
      <div className="flex justify-center">
        {/* Uncomment if image needed */}
        {/* 
        <Image
          src={dm2}
          width={400}
          height={100}
          className="w-full max-w-sm h-auto p-3"
          alt="Digital Marketing Training"
        /> 
        */}
      </div>

    </div>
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
              {/* paragraph 2 */}
              <div className="main_container mx-auto py-10 flex flex-col lg:flex-row items-center">
                {/* Left Side - Text Content */}
                <div className="p-6 w-full lg:w-4/5 px-2 sm:px-4 md:px-3 lg:px-0 text-justify font-light text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">
                  <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] pb-2 3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
                    Why Choose Us as a Python Institute
                  </h3>
                  <div className="text-justify   xs:p-1 3xl:leading-9 font-light sm:px-1  lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    Choosing the right Python institute in Hyderabad plays a crucial role in shaping your development career. Our institute provides a structured training environment with expert faculty, practical sessions, and a job-driven curriculum. The Python course includes detailed sessions on programming logic, Django framework, front-end development, and deployment workflows that companies expect from skilled developers. Students receive individual attention through doubt-clearing sessions, code reviews, and hands-on lab practice. As one of the leading Python classes in Hyderabad, we focus on preparing learners for real-time challenges through assignments, assessments, and guided projects. Our placement support covers resume building, mock interviews, coding tests, and job referrals through our network of hiring partners. Whether you are searching for Python coaching in Hyderabad or a reliable institute near you, we provide complete training support that helps students become confident and industry-ready professionals.
                  </div>
                  {/* <div className="mt-2">
                    {[
                      "A portfolio of projects demonstrating end-to-end development skills",
                      "Experience working with the latest AI, web, and cloud technologies",
                      "The confidence to ace interviews and secure positions in top IT companies",
                    ].map((role, index) => (
                      <div
                        key={index}
                        className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-3 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]"
                      >
                        <TiStar className="text-md  text-[#FE543D] mr-2   " />
                        {role}
                      </div>
                    ))}
                  </div>
                  <div className="text-justify  mt-4 xs:pl-4 3xl:leading-9 font-light sm:px-4 md:px-3 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    This is more than a course—it’s your Polaris to becoming a
                    Full Stack Python Developer who leads in the tech industry.
                  </div> */}
                  <div className="w-full flex justify-center xs:justify-start lg:pl-1 2xl:pl-0">
                    <Link
                      href={`/discover/contact-us?course=${encodeURIComponent(
                        courseData?.coursename || ""
                      )}`}
                    >
                      <div className="lg:px-2 2xl:px-1  mt-8 mb-5 text-start">
                        <button
                          className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9
                       2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                   rounded-lg flex justify-center items-center font-normal"
                        >
                          Contact Us
                        </button>
                      </div>
                    </Link>
                  </div>
                </div>

                {/* Right Side - Image */}
                <div className="w-full lg:w-1/2 flex justify-center p-4">
                  <Image
                    src={p2}
                    width={400}
                    height={100}
                    alt="Full stack Python Training image"
                    className="w-full max-w-md lg:max-w-lg"
                  />
                </div>
              </div>
            </li>
            <li>
              <Workingprofessional courseData={courseData} />
            </li>
            <li>
              <Hiringcompanies courseData={courseData} />
            </li>

            <li>
              {/* paragraph 3 */}
              <div className="flex flex-col py-10 gap-4 main_container mx-auto ">
                <div className="flex flex-col gap-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-4 items-start">
                    <div className="px-2 text-justify font-light sm:px-4 md:px-3 lg:px-0 text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">
                      <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] pb-2 3xl:text-[2.5rem] font-medium text-left xs:pl-1 lg:pl-0">
                        Full Stack Python Course Benefits
                      </h3>
                      <div className="text-justify  xs:justify-start 3xl:leading-9 font-light sm:px-1 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                        The Full Stack Python course prepares you for a wide range of career opportunities in software development. Students learn how to build both front-end and back-end components using Python, Django, HTML, CSS, JavaScript, and database tools. This training gives you the ability to create complete web applications, integrate APIs, and deploy real-time solutions. Our program is structured to match the expectations of top companies hiring full stack developers. With Hyderabad emerging as a major IT hub, completing this full stack python course improves your chances of securing roles such as Python developer, backend developer, full stack developer, and automation engineer. The course includes
                        <span className="text-blue-600 font-normal">
                          <Link href={"https://teksacademy.com/blogs/top-ten-python-projects"}> multiple capstone projects </Link>

                          </span> 
                        that help you showcase your technical capability during interviews. Learners benefit from expert mentorship, continuous assessments, and practical exposure. This comprehensive training approach makes our program a preferred choice for aspirants looking for career-oriented Python training in Hyderabad.
                      </div>

                      {/* <div className="text-justify  mt-4 xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                        What sets us apart? Live Technical Projects with
                        real-time problem-solving, Capstone Projects that
                        simulate industry challenges, Student-led Seminars &
                        Hackathons to boost collaboration and confidence. By the
                        end of the program, you will not only have technical
                        expertise but also a portfolio of deployable projects
                      </div> */}
                      <div className="lg:px-2 2xl:px-1  mt-8 mb-5 text-start">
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
                    <div className="flex justify-center">
                      <Image
                        src={p3}
                        width={500}
                        height={100}
                        className="w-full max-w-sm h-auto p-3"
                        alt="Python Full Stack image"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li>
              <Successstories />
            </li>
            <li>
              {" "}
              <Coursefee
                courseName={courseData.coursename}
                cardSection={true}
              />
            </li>
            <li>
              <Accordian data={pythonFaq} />
            </li>
            <li>
              <MostSearchedTerms
                course="best-full-stack-python-development-course-training-institute"
                terms={pythonMostSearched}
              />
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
