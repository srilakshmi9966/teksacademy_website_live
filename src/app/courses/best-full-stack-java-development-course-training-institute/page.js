import Accordian from "@/app/components/Accordian";
import Coursefee from "@/app/components/Coursefee";
import Coursepagebanner from "@/app/components/Coursepagebanner";
import Excel from "@/app/components/Excel";
import Hiringcompanies from "@/app/components/Hiringcompanies";
import MostSearchedTerms from "@/app/components/MostSearchedTerms";
import Nutshell from "@/app/components/Nutshell";
import Partners from "@/app/components/Partners";
import Partnershiptabs from "@/app/components/Partnershiptabs";
import Successstories from "@/app/components/Successstories";
import Tshirtsection from "@/app/components/Tshirtsection";
import Link from "next/link";
import Workingprofessional from "@/app/components/Workingprofessional";
import Head from "next/head";
import { TiStar } from "react-icons/ti";
export const metadata = {
  title: "Full Stack Java Developer Training | Java Course in Hyderabad",
  description:
    "Become a job-ready Full Stack Java developer with expert-led training, real-time projects, and placement support in Hyderabad. Enrol now at Teks Academy.",
};
export default function FullstackJava() {
  const javaMostSearched = [
    "Java course",
    "Full stack java developer course",
    "Full stack java developer training",
    "Java course near me",
    "Java online course",
    "Java script course",
    "Java programming language for beginners",
    "Java certification course",
    "Java course in hyderabad",
    "Best java training institutes in hyderabad with placements",
    "Best institute for java full stack developer in hyderabad",
    "Best java full stack developer course",
    "Best institute for java full stack developer",
    "Java programming course online",
    "Java programming certification course",
    "Java training in hyderabad",
    "Java institute in hyderabad",
    "Learn java coding",
    "Java full stack course",
  ];
  const courseData = {
    Rating: "5.0",
    Reviews: "18862 Reviews",
    coursename: "Full-Stack-Java",
    Development_Course:
      "Full Stack Java Developer Training in Hyderabad with Placement Assistance.",
    Course_list: [
      "Explore Core Java, OOPs, Spring Boot, and Microservices",
      "Develop dynamic web apps with Angular and REST APIs",
      "Work with advanced Java frameworks like Spring MVC",
      "Handle database connectivity using JDBC and JPA",
      "Optimize Java applications with coding practices",
      "Get expert mentorship with 100% placement support",
    ],
  };
  const javaFaq = [
    {
      title: "Why is the Full Stack Java course in high demand today?",
      content:
        "Full Stack Java courses are in high demand because Java remains one of the most powerful and secure programming languages, even in the AI era. Many companies still rely on Java for enterprise and AI-integrated web applications. That’s why Java full stack training in Hyderabad is preferred by students aiming for future-proof IT careers.",
    },
    {
      title: "What is the future after learning a Full Stack Java course?",
      content:
        "After completing a full stack Java developer course, students can explore roles in software development, AI integration, and cloud-based applications. Since Java adapts easily to new technologies, it ensures strong career growth with AI and automation trends.",
    },
    {
      title:
        "Which is the best institute to learn a Full Stack Java course in Hyderabad?",
      content:
        "Several institutes offer quality full stack Java training in Hyderabad, but the best one should have real-time projects, industry mentors, and placement assistance. Teks Academy is one such trusted option with hands-on learning and a structured training path.",
    },
    {
      title: "What topics are covered in a Full Stack Java developer course?",
      content:
        "A Full Stack Java Developer course in Hyderabad covers Core Java, Advanced Java, JDBC, Servlets, JSP, Spring Boot, Hibernate, HTML, CSS, JavaScript, React, and database management. Students also learn project deployment and version control using Git, ensuring complete front-end and back-end development skills.",
    },
    {
      title:
        "What salary can I expect after completing a Full Stack Java course?",
      content:
        "After completing a Java full stack developer course with placement, freshers can expect salaries between ₹3 LPA to ₹6 LPA, depending on their project experience and skills. With experience and expertise in frameworks like Spring Boot and React, professionals can earn higher packages across MNCs.",
    },
    {
      title:
        "What is the fee and duration of a Full Stack Java course in Hyderabad?",
      content:
        "The Full Stack Java course in Hyderabad usually lasts 3 to 6 months, with fees ranging from ₹25,000 to ₹60,000 depending on the institute. Students learn through real-time projects and placement training. Teks Academy offers this course at an affordable fee while ensuring quality learning and hands-on experience.",
    },
    {
      title: "Can non-IT or beginners learn Full Stack Java development?",
      content:
        "Yes, beginners and non-IT students can learn Full Stack Java development with the right training. Starting from Java basics, front-end technologies, and back-end frameworks like Spring Boot, consistent practice and hands-on projects help build practical coding skills and prepare learners for job-ready careers in web development",
    },
    {
      title: "Which is better in Java — front-end or back-end development?",
      content:
        "Java is mainly preferred for back-end development because of its scalability, security, and robust performance in handling server-side applications, databases, and APIs. Front-end development usually relies on HTML, CSS, and JavaScript, while Java shines in building complex business logic and large-scale backend systems used by top companies.",
    },
    {
      title:
        "What are the job opportunities after completing a Full Stack Java course?",
      content:
        "After completing a Full Stack Java course, you can work as a Full Stack Developer, Java Developer, Software Engineer, or Back-End Developer. With experience, you can grow into roles like Technical Architect or DevOps Engineer across industries such as banking, healthcare, e-commerce, and technology.",
    },
    {
      title:
        "How do salary and job demand compare for Java frontend vs backend?",
      content:
        "Java backend developers earn higher salaries and have a stronger demand than frontend developers. Backend roles are vital for enterprise and cloud applications, averaging around ₹9 LPA, while frontend roles earn about ₹6 LPA, mainly in startups, with comparatively moderate demand across industries.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Full Stack Java Developer Training in Hyderabad",
    description:
      "Become a job-ready Full Stack Java developer with expert-led training, real-time projects, and placement support in Hyderabad. Enroll now at Teks Academy.",
    url: "https://teksacademy.com/courses/best-full-stack-java-development-course-training-institute",

    provider: {
      "@type": "Organization",
      name: "Teks Academy",
      url: "https://teksacademy.com/courses/best-full-stack-java-development-course-training-institute",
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
      reviewCount: "18862",
    },

    review: [
      {
        "@type": "Review",
        reviewBody:
          "I completed the SQL part of the Full Stack Java course. The trainer explained additional SQL concepts clearly, and I gained strong practical knowledge.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Janaki Ram Sanka",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "Great experience with the counselling team and faculty. They guided me in choosing the right full stack development path. The demo session helped me finalize my career direction.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Vasanth Kumar",
        },
      },
      {
        "@type": "Review",
        reviewBody:
          "I had an amazing learning experience at Teks Academy. The curriculum, practical sessions, and faculty support made complex topics easy to learn. Highly recommended.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Ketlev",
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
            <div className="main_container mx-auto flex flex-col items-center">
  <div className="p-6 w-full px-2 sm:px-4 md:px-3 lg:px-0 text-justify font-light text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">

    {/* Heading */}
    <h2 className="text-start lg:text-center xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] lg:pb-2 3xl:text-[2.5rem] font-medium xs:pl-1 lg:pl-0">
      Java Course Overview
    </h2>

    {/* Paragraph 1 */}
    <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-2 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
     The Full Stack Java Developer Training at Teks Academy is designed to help learners build strong, industry-ready skills in Core Java, Advanced Java, Spring Boot, Microservices, REST APIs, front-end technologies, and deployment workflows. This program is ideal for beginners, graduates, and working professionals who want to transition into full stack development roles with confidence. Our Java course in Hyderabad focuses on hands-on training, real-time project development, and job-oriented learning. You will gain practical experience in building scalable applications, working with databases, integrating front-end and back-end systems, and understanding enterprise-level development processes used across top IT companies. With Hyderabad emerging as a major IT hub, the demand for skilled full stack Java developers continues to grow. This course equips you with the technical expertise and practical exposure required to secure high-paying roles in product companies, startups, and MNCs.
    </div>

    {/* Paragraph 2 */}
    {/* <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-2 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem] mt-2">
      Training is delivered through both online and classroom formats, allowing
      learners to choose a mode that fits their schedule while receiving the
      same depth of instruction. Each module is supported by live
      demonstrations, hands-on exercises, and real campaign examples. This
      approach ensures learners understand not just what to do, but why it
      works. By the end of the course, students are prepared to apply{" "}
      <span className="text-blue-600 font-normal">
        <Link href={"https://teksacademy.com/blogs/digital-marketing-strategies"}>
          digital marketing strategies
        </Link>
      </span>{" "}
      confidently across multiple platforms and business models.
    </div> */}

    {/* Button */}
    <div className="w-full flex justify-start pl-1.5 2xl:pl-0">
      <Link
        href={`/forms/request-call-back${
          courseData === false
            ? ""
            : `?course=${encodeURIComponent(courseData.coursename)}`
        }`}
      >
        <div className="2xl:px-1 mb-5 text-start lg:mt-4">
          <button
            className="bg-[#FE543D] text-white text-[0.8rem] w-36 h-10 lg:text-[16px]
            2xl:h-9 2xl:w-[12rem] 2xl:text-[1rem]
            lg:w-[11rem] xl:w-[11rem]
            3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
            rounded-lg flex justify-center items-center font-normal"
          >
            Request Call Back
          </button>
        </div>
      </Link>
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
 <div className="main_container mx-auto flex flex-col  items-center ">
                
               <div className="p-6 w-full  px-2 sm:px-4 md:px-3 lg:px-0 text-justify font-light text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">
                  <h3 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] lg:pb-2 3xl:text-[2.5rem] font-medium text-left lg:text-center xs:pl-1 lg:pl-0">
                     Why Choose Teks Academy for Full Stack Java Course
                  </h3>
                  <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-2 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    
                 Teks Academy is recognized among the best Java training
                  institutes in Hyderabad due to its highly structured
                  curriculum, experienced trainers, and consistent placement
                  outcomes. Our instructors are senior Java developers with
                  strong experience in real-time application development, giving
                  learners insights into actual industry workflows. We provide
                  Online & Offline training, dedicated labs, coding practice
                  sessions, live project implementation, and continuous mentor
                  support to ensure you develop job-ready capabilities. The
                  training focuses equally on conceptual clarity and practical
                  execution, helping learners master Java, Spring Boot, APIs,
                  cloud deployment fundamentals, and modern development tools.
                  Our placement team supports you through resume building, mock
                  interviews, coding tests, and direct connections with hiring
                  partners across Hyderabad. With a strong track record of
                  successful student placements, Teks Academy stands out as a
                  trusted choice for Full Stack Java Developer Course.                
                    </div>

           

                <div className="w-full flex justify-start pl-1.5  2xl:pl-0">
                 <Link
                    href={`/discover/contact-us?course=${encodeURIComponent(
                      courseData?.coursename || ""
                    )}`}
                  >
                    <div className="2xl:px-1   mb-5 text-start lg:mt-4">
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
              </div>
            </li>
            <li>
              <Workingprofessional courseData={courseData} />
            </li>
            <li>
              <Hiringcompanies courseData={courseData} />
            </li>
            <li>
              {/* paragraph 3*/}

 <div className="main_container mx-auto flex flex-col  items-center ">
                
               <div className="p-6 w-full  px-2 sm:px-4 md:px-3 lg:px-0 text-justify font-light text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem]">
                  <h2 className="xs:text-[1.2rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem] lg:pb-2 3xl:text-[2.5rem] font-medium text-left lg:text-center xs:pl-1 lg:pl-0">
                    What You Will Gain from This Full Stack Java Program
                  </h2>
                  <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-2 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                   
                This program is carefully designed to ensure that learners
                    become capable of handling real development tasks from the
                    ground up. You will work on projects that simulate real
                    product environments, allowing you to build applications,
                    integrate services, and apply development workflows
                    confidently. By the end of the program, you will be familiar
                    with essential tools, 
                     <span className="text-blue-600 font-normal">  
                      <Link href={"https://teksacademy.com/blogs/best-frontend-frameworks-full-stack-developers"}> frameworks</Link> </span>and techniques used in
                    modern technical teams.                
                    </div>

           <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-2 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                   
                           The course prepares you for a broad range of opportunities
                    across Hyderabad’s fast-growing technology ecosystem.
                    Graduates can explore roles in full stack development,
                    backend engineering, REST API development, and application
                    maintenance roles, depending on their interests and
                    strengths. Every skill you acquire in this program is mapped
                    to current industry requirements, making your learning
                    relevant and outcome driven. You also gain long-term support
                    through doubt-clearing sessions, interview preparation, and
                    personalized guidance, ensuring you step into your career
                    path with clarity and confidence.    
                    </div>

                <div className="w-full flex justify-start pl-1.5  2xl:pl-0">
                   <Link
                    href={`/forms/syllabus?course=${encodeURIComponent(
                      courseData.coursename || ""
                    )}`}
                  >
                    <div className=" 2xl:px-1   mb-5 text-start lg:mt-4">
                      <button
                        className="bg-[#FE543D]  text-white text-[0.8rem] w-36 h-10 lg:text-[16px]   2xl:h-9 
                      2xl:w-[12rem] 2xl:text-[1rem] lg:w-[11rem] xl:w-[11rem] 3xl:h-11 3xl:w-[14rem] 3xl:text-[1.2rem]
                  rounded-lg flex justify-center items-center font-normal"
                      >
                        Download&nbsp;Syllabus
                      </button>
                    </div>
                  </Link>
                </div>
              </div>
              </div>
            </li>
            <li>
              <Successstories />
            </li>
            <li>
              <Coursefee
                courseName={courseData.coursename}
                cardSection={true}
              />
            </li>
            <Accordian data={javaFaq} />
            <li>
              <MostSearchedTerms
                course="best-full-stack-java-development-course-training-institute"
                terms={javaMostSearched}
              />
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
