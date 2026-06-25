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
  title: "Best AutoCAD Course Institute in Hyderabad",
  description:
    "Join the top AutoCAD training institute in Hyderabad with expert trainers, real-time projects, and placement support. Enrol now and build job-ready CAD skills",
};
export default function Autocad() {
  const autocadKeywords = [
    "Autocad course training",
    "Best AutoCAD training institute in Hyderabad",
    "Top AutoCAD training institute",
    "AutoCAD course online",
    "AutoCAD training near me",
    "AutoCAD certification course",
    "AutoCAD for beginners",
    "AutoCAD mechanical course",
    "AutoCAD civil engineering course",
    "AutoCAD 3D modeling course",
    "AutoCAD electrical course",
    "Best AutoCAD course in Hyderabad",
    "AutoCAD course with placement",
  ];
  const autoCADFAQs = [
    {
      title:
        "What is AutoCAD, and why is it essential for design professionals?",
      content:
        "AutoCAD is a powerful computer-aided design (CAD) software developed by Autodesk, primarily used for creating detailed 2D and 3D drawings. It is widely utilized in industries like architecture, engineering, construction, and manufacturing for drafting, design, and documentation purposes. AutoCAD has become the industry standard for designing precise blueprints, schematics, and layouts, making it an essential tool for professionals in these fields.",
    },
    {
      title: "Who should take an AutoCAD course?",
      content:
        "An AutoCAD course is ideal for individuals pursuing careers in architecture, engineering, interior design, product design, civil engineering, or construction. Whether you're a student, a professional looking to upgrade your skills, or someone starting a new career in design, AutoCAD training can enhance your ability to work with complex technical drawings and designs.",
    },
    {
      title: "What skills will I learn in an AutoCAD course?",
      content:
        "In an AutoCAD course, you will learn to create 2D drawings, work with layers, annotate designs, and apply dimensions. You'll also explore 3D modeling, rendering, and visualization techniques. Additionally, you will learn how to customize AutoCAD with blocks, templates, and tools to streamline your workflow. Advanced courses may also cover advanced 3D design, dynamic blocks, and AutoLISP programming.",
    },
    {
      title: "Is AutoCAD difficult to learn for beginners?",
      content:
        "AutoCAD is a complex software with a wide range of features, but it is beginner-friendly if approached step by step. Most courses start with the basics, such as understanding the interface, simple drawing tools, and basic commands. With regular practice and hands-on exercises, beginners can quickly gain confidence and progress to more advanced topics.",
    },
    {
      title: "How long does it take to learn AutoCAD?",
      content:
        "The time it takes to learn AutoCAD varies depending on your prior experience and the course structure. On average, it takes about 2 to 3 months to become proficient in the basics of AutoCAD. For more advanced skills, like 3D modeling or AutoCAD customization, it may take an additional 2 to 3 months. Consistent practice and real-world projects will help you build proficiency faster.",
    },
    {
      title: "What is the difference between 2D and 3D design in AutoCAD?",
      content:
        "In AutoCAD, 2D design focuses on creating flat drawings, such as floor plans, elevations, and technical schematics. It involves drawing lines, shapes, and symbols to represent real-world objects. 3D design, on the other hand, involves creating three-dimensional models and visualizations, which can be rotated, scaled, and rendered for more realistic representations of objects or structures.",
    },
    {
      title: "Will an AutoCAD course help me find a job?",
      content:
        "Yes, completing an AutoCAD course enhances your employability, especially in industries like architecture, engineering, construction, and interior design. Many companies look for professionals who are proficient in AutoCAD for drafting, designing, and creating accurate technical drawings. A certification or expertise in AutoCAD can significantly improve your chances in job interviews and help you stand out from other candidates.",
    },
    {
      title: "What job roles can I pursue after completing an AutoCAD course?",
      content:
        "After completing an AutoCAD course, you can pursue roles like AutoCAD Drafter, Architectural Designer, Civil Engineer, Mechanical Designer, Electrical Drafter, Interior Designer, or Project Manager. Many industries, including architecture, construction, and manufacturing, rely on AutoCAD to create designs, so the opportunities are abundant.",
    },
    {
      title: "Can I use AutoCAD for 3D modeling and rendering?",
      content:
        "Yes, AutoCAD is widely used for 3D modeling and rendering. You can create 3D models of buildings, mechanical parts, and other objects, and use AutoCAD’s rendering tools to produce realistic images of your designs. While AutoCAD is not as advanced as specialized 3D design software like Blender or 3ds Max, it is a versatile tool for both 2D and 3D design.",
    },
    {
      title: "Is AutoCAD compatible with other design software?",
      content:
        "Yes, AutoCAD is compatible with several other design and modeling software. You can export AutoCAD drawings in various formats (such as DWG, DXF, and PDF) to share with other programs like Revit, SketchUp, or Rhino. Additionally, AutoCAD supports integration with rendering tools like 3ds Max and rendering engines like V-Ray, allowing for seamless workflows across different software platforms.",
    },
    {
      title: "How does AutoCAD help in architecture and construction?",
      content:
        "AutoCAD is widely used in architecture and construction for designing floor plans, elevations, and site layouts. It allows architects and engineers to create precise, scaled drawings and specifications that contractors can follow during construction. AutoCAD also enables the creation of detailed technical drawings and documentation, which are crucial for building permits and regulatory approval.",
    },
    {
      title: "Can I automate tasks in AutoCAD?",
      content:
        "Yes, AutoCAD supports automation through scripting and programming languages like AutoLISP, VBA, and Python. You can create custom commands, automate repetitive tasks, and streamline your workflow by writing macros and scripts. Automating tasks in AutoCAD can save time and improve accuracy, especially when working on large, complex projects.",
    },
    {
      title:
        "What are some essential tools and commands I will learn in AutoCAD?",
      content:
        "In AutoCAD, you'll learn key commands and tools for drawing, modifying, and annotating designs. Some essential tools include LINE, CIRCLE, RECTANGLE, POLYLINE, OFFSET, TRIM, EXTEND, MIRROR, ARRAY, and FILLET. You'll also learn how to use layers, hatching, dimensioning tools, and how to manage blocks and external references.",
    },
    {
      title: "What is the difference between AutoCAD and Revit?",
      content:
        "While both AutoCAD and Revit are used in the architecture and construction industries, they serve different purposes. AutoCAD is primarily a 2D and 3D drafting tool used for creating precise drawings and designs. Revit, on the other hand, is a Building Information Modeling (BIM) software used for creating and managing 3D models of buildings and their components. Revit offers more advanced features for collaboration, visualization, and data management in large-scale construction projects.",
    },
    {
      title: "Can AutoCAD be used for electrical and mechanical design?",
      content:
        "Yes, AutoCAD is commonly used for electrical and mechanical design. AutoCAD has specialized toolsets, such as AutoCAD Electrical and AutoCAD Mechanical, that include libraries of components and symbols specific to these fields. These toolsets allow you to create detailed electrical schematics, wiring diagrams, and mechanical parts with precision.",
    },
    {
      title: "What are AutoCAD blocks, and how are they used?",
      content:
        "AutoCAD blocks are reusable objects or components that you can insert into your drawings. For example, you can create a block for a door, window, or piece of furniture, and then use it in multiple drawings. Blocks help standardize designs, reduce drawing time, and ensure consistency across different projects. You can also create dynamic blocks that allow you to modify the block’s size or properties.",
    },
    {
      title: "How can I stay up to date with AutoCAD’s new features?",
      content:
        "AutoCAD is regularly updated with new features and improvements. You can stay up to date by following Autodesk’s official blog, joining AutoCAD forums, attending webinars, and checking for software updates through AutoCAD’s “What’s New” section. Participating in the AutoCAD community and online courses also helps you stay informed about the latest tools and techniques.",
    },
    {
      title: "Is AutoCAD suitable for 3D printing?",
      content:
        "Yes, AutoCAD can be used for creating 3D models that can be exported for 3D printing. You can design objects in 3D, adjust parameters, and then export the model in formats like STL, which is compatible with most 3D printers. AutoCAD also allows you to check for errors in your 3D model before printing, ensuring the design is ready for production.",
    },
    {
      title:
        "Can AutoCAD be used in other industries besides architecture and engineering?",
      content:
        "Yes, AutoCAD is versatile and used in a variety of industries beyond architecture and engineering, including interior design, automotive design, product design, fashion design, and even theatrical set design. Any industry that requires technical drawings, schematics, or 3D modeling can benefit from AutoCAD’s capabilities.",
    },
  ];

  const courseData = {
    Rating: "4.7",
    Reviews: "1862 Reviews",
    coursename: "Autocad-Course",
    Development_Course:
      "AutoCAD Training Institute in Hyderabad – Job-Ready CAD Course",
    Course_list: [
      "Master Advanced Excel for Data Analysis & Reporting",
      "Learn Pivot Tables, Macros, VBA & Data Visualization",
      "Work with Power Query, Power Pivot & Dashboard Creation",
      "Automate Tasks & Improve Business Decision-Making",
      "Gain expertise in RESTful APIs and integrations.",
      "Get Salesforce Certification & Start a High-Paying Career",
    ],
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "AutoCAD Training Institute in Hyderabad – Job-Ready CAD Course",
    description:
      "Join the top AutoCAD training institute in Hyderabad with expert trainers, real-time projects, and placement support. Enrol now and build job-ready CAD skills.",
    url: "https://teksacademy.com/courses/best-autocad-course-training-institute",

    provider: {
      "@type": "Organization",
      name: "Teks Academy",
      url: "https://teksacademy.com",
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
          streetAddress: "Hyderabad, Vizag, Bangalore",
          addressLocality: "Hyderabad, Vizag, Bangalore",
          addressRegion: "Telangana, Andhra Pradesh, Karnataka",
          addressCountry: "IN",
        },
      },
    },

    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "1862",
    },

    review: [
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "T Rajesh",
        },
        reviewBody:
          "This AutoCAD course was beginner-friendly yet industry relevant. From basic commands to complex layouts, I gained strong drafting skills. Teks Academy is the best AutoCAD training institute in Hyderabad.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
      },
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Jeevan",
        },
        reviewBody:
          "I enrolled in AutoCAD certification training at Teks Academy. Their hands-on approach, expert trainers, and real-time projects gave me confidence in executing detailed technical designs.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
      },
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "MD Abdullah",
        },
        reviewBody:
          "AutoCAD training at Teks Academy included real-time design practice, tool mastery, and guidance from expert mentors. It was a career-transforming experience with job-focused learning and placement support.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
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
            <div className="main_container mx-auto flex flex-col lg:flex-row items-center py-7 p-1  lg:gap-4">
              {/* Left Side Content */}
              <div className="lg:w-full text-left  ">
                <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center mb-2 leading-tight">
                  Design Excellent with the Best AutoCAD Training
                  <br />
                </h2>
                <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  Our AutoCAD course in Hyderabad is designed to turn beginners
                  into professional designers with complete mastery in 2D
                  drafting and 3D modeling. From the top AutoCAD training
                  institute, you will learn essential tools like layers,
                  dimensioning, annotation, isometric drawing, plotting, and
                  rendering. We also cover architectural, civil, and mechanical
                  drawings, site layout planning, and advanced commands to help
                  you design with precision and confidence.
                </div>
                <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  Choose expert mentors with industry experience, ensuring you
                  gain real-time project exposure and job-ready skills. With our
                  AutoCAD course with certificate, you can gain industry-based
                  certification that boosts your resume and career prospects.
                  Whether you are aiming to work in construction, manufacturing,
                  or design, our curriculum is updated according to industry
                  needs.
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
                <h2 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center  leading-tight">
                  Learn Anytime with the AutoCAD Online Course!
                </h2>
              </div>
              <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                Taking up the AutoCAD online course at Teks Academy is a perfect
                opportunity for you to learn industry-relevant skills from
                anywhere and at any time. With our online flexibility, you can
                balance your work while gaining in-demand design knowledge used
                in real-world projects. This course covers industry based
                updated topics that are perfect for you if you want to be
                aspiring architects, engineers, and designers. Online learning
                helps you develop practical skills through interactive sessions,
                mentor guidance, and hands-on assignments, all at their own
                pace. It removes the barriers of location and time, allowing you
                to stay updated with the latest AutoCAD tools and trends.
              </div>
              <div className="w-full flex justify-start  ">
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
            <Workingprofessinal courseData={courseData} cardSection={false} />
          </li>
          <li>
            <Hiringcompanies courseData={courseData} />
          </li>
          <li>
            {/* paragraph 3*/}
            <div className="main_container flex flex-col py-7 lg:gap-4  p-1  mx-auto ">
              <div>
                <h3 className="text-[1rem] xs:text-[1.2rem] md:pl-6 xs:pl-2 lg:pl-4 lg:text-[1.6rem] xl:text-[1.8rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-medium xs:text-left lg:text-center  leading-tight">
                  Launch Your Career in Design with the Top AutoCAD Course!
                  <br />
                </h3>
              </div>
              <div className="text-left text-xl ">
                <div className="text-justify   xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  For starting your career in design, architecture, or
                  engineering,{" "}
                  <a
                    href="https://teksacademy.com/"
                    className="text-[#2A619D]  hover:border-b-2  hover:border-[#2A619D] "
                  >
                    Teks Academy
                  </a>{" "}
                  is the most trusted AutoCAD training center in Hyderabad.
                  Acquire practical knowledge from the best through
                  expert-designed AutoCAD courses that help one advance
                  designing skills, be it the basics or the advanced level, in
                  the real-time project and hands-on sessions. Learn from
                  industry professionals as they teach one from scratch, using
                  the latest tools and techniques.
                </div>
                <div className="text-left lg:text-xl  xs:pl-2 3xl:leading-9 font-medium sm:px-4 md:px-6 lg:px-0 xs:text-[1rem] xl:text-xl 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                  What makes us the top choice?
                </div>
                <div className="py-3 ">
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Experienced trainers with 10+ years in the field
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Real-world project-based learning
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Flexible online + offline classes
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Internship support and career guidance
                  </span>
                  <span className="flex flex-row items-center xs:pl-4 3xl:leading-9 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    <TiStar className="text-md text-[#FE543D] mr-2" />
                    Updated 2025 curriculum for job readiness
                  </span>

                  {/* <span className="flex xs:pl-4 flex-row items-center 3xl:text-[1.5rem] mt-2">
                      <TiStar className="text-md text-[#FE543D] mr-2" />
                      IEP Training for real-time learning
                    </span>
                    <span className="flex xs:pl-4 flex-row items-center 3xl:text-[1.5rem] mt-2">
                      <TiStar className="text-md text-[#FE543D] mr-2" />
                      Mock Interviews
                    </span>
                    <span className="flex xs:pl-4 flex-row items-center 3xl:text-[1.5rem] mt-2">
                      <TiStar className="text-md text-[#FE543D] mr-2" />
                      Portfolio Building
                    </span> */}
                </div>
              </div>
              <div className="flex justify-start items-center  lg:pl-0 pt-4 xs:pl-4 md:pl-6">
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
            <Coursefee courseName={courseData.coursename} />
          </li>
          <li>
            <Accordian data={autoCADFAQs} />
          </li>
          <li>
            <MostSearchedTerms
              course="best-autocad-course-training-institute"
              terms={autocadKeywords}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
