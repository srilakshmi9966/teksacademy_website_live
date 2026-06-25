import AboutTeks from "@/app/components/AboutTeks";
import Branchname from "@/app/components/Branchname";
import CourseDetails from "@/app/components/CourseDetails";
import Excel from "@/app/components/Excel";
import Iitguwathi from "@/app/components/Iitguwathi";
import Nutshell from "@/app/components/Nutshell";
import Successstories from "@/app/components/Successstories";
import Awards from "@/app/components/Awards";
import Gallery from "@/app/components/Gallery";
import Blog from "@/app/components/Blog";
import FeaturedIn from "@/app/components/FeaturedIn";
import Accordian from "@/app/components/Accordian";
const python =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/python.webp";
const fullstack =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/fullstack.webp";
const data_science =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_science.webp";
const data_analytics =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_analytics.webp";
const digital_Marketing =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/digital_Marketing.webp";
const revit =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/revit.webp";
const software_tools =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/software_tools.webp";
const aws_dev =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp";
export const metadata = {
  title: "Best Software Training Institute in Bangalore",
  description:
    "Teks Academy Bangalore offers top training in Java, Python, AWS, Data Science & Digital Marketing with expert mentors, projects, and 100% placement support. ",
};
const bangalore = () => {
  const branchData = {
    Branch: "Bangalore",
    Rating: "5.0",
    Reviews: "2026 Reviews",
    title: "The Best Software Training Institute in Bangalore",
    about:
      "Thus Bangalore, the Silicon Valley of India now welcomes Teks Academy, The best software training institute in India. Bangalore is the IT capital of India, attracting techies and professionals looking for the finest in software training. The onslaught of global tech firms has turned this city into a software education and IT upskilling hotspot. Teks Academy caters to industry-driven training in Bangalore, taking students through programming languages, emerging technologies, and trending software courses. It makes young techies to keep them ahead in the fast-paced, fiercely competitive world of IT job opportunities.",
  };
  const courselist = [
    {
      id: 1,
      vectorimg: python,
      course: "Full Stack Python",
      course_content:
        "This advanced Python full stack developer course in Bangalore covers fundamentals of Python, web frameworks like Django and Flask, database management, and client-side technologies. It is among the most advanced IT courses of 2026.",
      coursetime: "New Batch Starts On ",
      branch: "Bangalore",
      cousedate: "Date :11/02/2026",
      courselink:
        "/courses/best-full-stack-python-development-course-training-institute",
    },
    {
      id: 2,
      vectorimg: fullstack,
      course: "Full Stack Java",
      course_content:
        "This intensive Java full stack developer course in Bangalore covers front-end and back-end development, equipping you with advanced Java skills. Our top trainers are committed to providing the best Java online training in Bangalore.",
      coursetime: "New Batch Starts On ",
      branch: "Bangalore",
      cousedate: "Date :11/02/2026",
      courselink:
        "/courses/best-full-stack-java-development-course-training-institute",
    },
    {
      id: 3,
      vectorimg: data_science,
      course: "Data Science",
      course_content:
        "Teks Academy offers the top Data Science course in Bangalore. This course covers Python, Machine Learning, and Data Analytics, guided by expert trainers with industry knowledge and includes globally recognized certification to boost your profile.",
      coursetime: "New Batch Starts On ",
      branch: "Bangalore",
      cousedate: "Date :11/02/2026",
      courselink: "/courses/best-data-science-course-training-institute",
    },
    {
      id: 4,
      vectorimg: aws_dev,
      course: "AWS & DevOps",
      course_content:
        "This program equips you with the skills to deploy, manage and scale applications on the AWS platform. The AWS training in Bangalore provides an opportunity for experiential learning from industry experts and CI/CD pipelines and infrastructure.",
      coursetime: "New Batch Starts On ",
      branch: "Bangalore",
      cousedate: "Date :11/02/2026",
      courselink: "/courses/best-awsplusdevops-course-training-institute",
    },
    {
      id: 5,
      vectorimg: digital_Marketing,
      course: "Digital Marketing",
      course_content:
        "Teks Academy – The best digital marketing institute in Bangalore offers a comprehensive program covering SEO, social media, content marketing, email campaigns, and more. This top course helps you learn advanced skills needed for 2026.",
      coursetime: "New Batch Starts On ",
      branch: "Bangalore",
      cousedate: "Date :11/02/2026",
      courselink: "/courses/best-digital-marketing-course-training-institute",
    },
    {
      id: 6,
      vectorimg: software_tools,
      course: "Testing Tools",
      course_content:
        "Teks Academy provides the best Testing Tools course in Hyderabad and Bangalore. This advanced training includes manual testing, Selenium, automation frameworks, mock interviews, and 100% placement assistance to prepare you for top QA roles.",
      coursetime: "New Batch Starts On ",
      branch: "Bangalore",
      cousedate: "Date :11/02/2026",
      courselink: "/courses/best-testingtools-course-training-institute",
    },
    {
      id: 7,
      vectorimg: data_analytics,
      course: "Data Analytics",
      course_content:
        "Learn advanced data tools with Teks Academy’s best Data Analytics course in Bangalore. Master PowerBI, SQL automation, dashboarding, and insights generation through hands-on training with real datasets and business case studies.",
      coursetime: "New Batch Starts On ",
      branch: "Bangalore",
      cousedate: "Date :11/02/2026",
      courselink: "/courses/best-data-analytics-course-training-institute",
    },
    // { id: 8, vectorimg: revit, course: 'Generative AI', course_content: 'Master GenAI tools like ChatGPT, DALL · E & NLP. Learn prompt engineering and AI content creation with hands - on projects and expert mentoring at Teks Academy.', courselink: '' },
  ];
  const banglorefaqs = [
    {
      title:
        "Why is Bangalore the best city to start a career in IT technologies?",
      content:
        "Bangalore is India’s IT hub offering vast opportunities in software, cloud, and AI. Students pursuing the Python course in Bangalore or Full Stack Developer course in Bangalore gain access to top companies and real-world project exposure.",
    },
    {
      title: "Which technologies are most in demand right now in Bangalore?",
      content:
        "In Bangalore, Python full stack development, AWS & DevOps, Data Science, and AI are highly in demand. Enrolling in a Python full stack developer course in Bangalore can help you start a promising IT career.",
    },
    {
      title: "What makes Python a preferred technology for modern developers?",
      content:
        "Python is easy to learn, versatile, and used in web, data, and AI applications. Teks Academy’s Python training in Bangalore helps learners build strong programming foundations with real-time projects and placement-focused sessions.",
    },
    {
      title: "Why are Data Science and AI becoming essential skills?",
      content:
        "Data Science and AI are transforming businesses globally. Students in the best Python course in Bangalore learn Python-based AI and data tools, opening high-paying job opportunities in analytics, machine learning, and automation.",
    },
    {
      title:
        "Can beginners without coding experience learn these technologies?",
      content:
        "Yes, even beginners can join Python classes in Bangalore at Teks Academy. The training starts from the basics and gradually moves to advanced concepts, making learning simple for students from non-technical backgrounds.",
    },
    {
      title: "How long does it take to become job-ready in these technologies?",
      content:
        "At Teks Academy, students can become job-ready within 4–6 months. Courses like the Python full stack developer course in Bangalore include hands-on projects, coding practice, and interview preparation sessions.",
    },
    {
      title: "What kind of projects will I work on during training?",
      content:
        "Students work on real-time projects in web apps, automation, and APIs. In the Python full stack developer course in Bangalore, Teks Academy ensures hands-on experience that builds confidence for job interviews.",
    },
    {
      title: "How does Teks Academy support placements in Bangalore?",
      content:
        "Teks Academy offers Python training in Bangalore with placement, including mock interviews, resume building, and job drives with top companies. Dedicated placement support helps students secure jobs in reputed IT firms.",
    },
    {
      title:
        "What salary can freshers expect after completing the Full Stack Developer course?",
      content:
        "After completing a full-stack developer course in Bangalore, freshers can expect software job salaries between ₹3 LPA and ₹6 LPA. The exact package depends on technical skills, real-time project experience, performance, and knowledge of front-end and back-end development tools.",
    },
    {
      title:
        "Why should I choose Teks Academy Bangalore for my IT career journey?",
      content:
        "Teks Academy Bangalore offers expert mentors, real-time projects, affordable Python courses in Bangalore fees, and 100% placement support — making it the best choice to start a successful IT career.",
    },
  ];

  const bangloreGallery = [
    {
      id: 1,
      name: "Bangalore Gallery 1",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/1.webp",
    },
    {
      id: 2,
      name: "Bangalore Gallery 2",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/2.webp",
    },
    {
      id: 3,
      name: "Bangalore Gallery 3",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/3.webp",
    },
    {
      id: 4,
      name: "Bangalore Gallery 4",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/4.webp",
    },
    {
      id: 5,
      name: "Bangalore Gallery 5",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/5.webp",
    },
    {
      id: 6,
      name: "Bangalore Gallery 6",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/6.webp",
    },
    {
      id: 7,
      name: "Bangalore Gallery 7",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/banglore/7.webp",
    },
    {
      id: 8,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image10.webp",
    },
    {
      id: 9,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image11.webp",
    },
    {
      id: 10,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image12.webp",
    },
    {
      id: 11,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image41.webp",
    },
    {
      id: 12,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image14.webp",
    },
    {
      id: 13,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image15.webp",
    },
    {
      id: 14,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image16.webp",
    },
    {
      id: 15,
      name: "Teks Gallery",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image24.webp",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Teks Academy",
    image:
      "https://teksacademy.com/_next/image?url=https%3A%2F%2Fteksacademynewwebsite.s3.ap-south-1.amazonaws.com%2Fassets%2Fimg%2Fcontactusimg%2FBangalore.webp&w=1080&q=75",
    "@id": "",
    url: "https://teksacademy.com/branch/best-software-training-institute-bangalore",
    telephone: "+91 9866047567",
    priceRange: "30000",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Site No 20, Krishna Shine, 1st Floor, Above Udipi Vaibhav Hotel, Near Marathahalli Ring road Junction, Marathahalli",
      addressLocality: "Bangalore",
      postalCode: "560037",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 12.9476439,
      longitude: 77.70164869999999,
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
    sameAs: [
      "https://www.instagram.com/teks_academy/",
      "https://www.linkedin.com/company/teks-academy/posts/?feedView=all",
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
              <Gallery galleryData={bangloreGallery} />
            </li>

            {/* <li><Blog/></li> */}

            <li>
              <FeaturedIn />
            </li>
            <li>
              <div className="main_container">
                <div className="flex justify-center items-center w-full">
                  <div className="mt-6 relative flex flex-col items-center">
                    <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                      <span className="text-[#2A619D]">Explore&nbsp;</span>
                      <span>Bangalore Branch</span>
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
                  <div className="w-full text-justify flex flex-col p-3 px-5 gap-3 lg:w-1/2">
                    <div className="3xl:leading-9 font-light text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                      Bangalore, India’s tech capital, is home to endless career
                      opportunities — and Teks Academy Bangalore stands out as
                      the ideal destination for future IT professionals. In
                      collaboration with E& ICT Academy- IIT Guwahati, we offer
                      top-rated IT courses including Digital Marketing, Full
                      Stack Java, Python, AWS & DevOps, and Data Science, all
                      designed to meet the demands of the 21st century tech
                      industry
                    </div>
                    <div className="3xl:leading-9 font-light text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                      Our Bangalore branch is perfectly located for students and
                      professionals, offering a dynamic learning environment
                      surrounded by tech parks, innovation hubs, and excellent
                      connectivity. At Teks Academy, we focus on 100% placement
                      assistance, real-time internships, and industry-recognized
                      certifications to help you land your dream job. Our expert
                      trainers ensure practical, career-focused learning that
                      balances deep technical understanding with hands-on
                      project work.
                    </div>
                  </div>

                  <div className="h-[450px] w-full lg:w-1/2 px-5 p-3">
                    {/* <div className="hidden md:block w-1/2  md:w-1/2 h-[400px] md:h-[400px] rounded-lg"> */}
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29893.663051540516!2d77.66546075263625!3d12.932988934440468!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae13ce6e9f79ef%3A0x978068d5f2a33281!2sTeks%20Academy%20-%20Best%20Software%20Training%20Institutes%20in%20Bangalore!5e1!3m2!1sen!2sin!4v1753339093748!5m2!1sen!2sin"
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
            <Accordian data={banglorefaqs} />
          </ul>
        </section>
      </div>
    </>
  );
};
export default bangalore;
