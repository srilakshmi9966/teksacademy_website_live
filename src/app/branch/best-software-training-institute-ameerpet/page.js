import AboutTeks from "@/app/components/AboutTeks";
import Branchname from "@/app/components/Branchname";
import CourseDetails from "@/app/components/CourseDetails";
import Excel from "@/app/components/Excel";
import Iitguwathi from "@/app/components/Iitguwathi";
import Nutshell from "@/app/components/Nutshell";
import Successstories from "@/app/components/Successstories";
import Awards from "@/app/components/Awards";
// import Iitguwathi from "./components/Iitguwathi";
import Gallery from "@/app/components/Gallery";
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
const BIM =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/BIM.webp";
const revit =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/revit.webp";
const auto_cad =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/auto_cad.webp";
const aws_dev =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp";
const idea =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/idea.webp";
const digital_Marketing =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/digital_Marketing.webp";
export const metadata = {
  title: "Best Software Training Institute in Ameerpet",
  description:
    "Join the best software courses in Ameerpet at Teks Academy. Live projects & job assistance.",
};

// softwatre traing
const ameerpet = ({ courseData }) => {
  const branchData = {
    Branch: "Ameerpet",
    Rating: "5.0",
    Reviews: "1826 Reviews",
    title: "Best Software Training Institute in Ameerpet",
    about:
      "Ameerpet - “Locality of the Rich”- Now became home to Teks Academy, the best software training institute in Hyderabad. The name Ameerpet is commonly used to refer to a wealthy area. It is popular due to its geographical location as the hub of the twin cities-Hyderabad and Secunderabad. After the IT boom started, it became a software training hub. A lot of training institutes came here. Students flock to the area to learn not just programming languages but also other IT technologies and trending software courses.",
  };
  const courselist = [
    {
      id: 1,
      vectorimg: python,
      course: "Full Stack Python",
      course_content:
        "This advanced Python full stack developer course in Ameerpet covers Python fundamentals, Django, Flask, database management, and client-side technologies. It is one of the top IT courses in Ameerpet for 2026.",
      coursetime: "New Batch Starts On ",
      branch: "Ameerpet",
      cousedate: "Date :11/02/2026",
      courselink:
        "/courses/best-full-stack-python-development-course-training-institute",
    },

    {
      id: 2,
      vectorimg: fullstack,
      course: "Full Stack Java",
      course_content:
        "This intensive Java full stack developer course in Ameerpet covers front-end and back-end development, equipping you with advanced Java skills. Our top trainers are at the forefront to provide Java online training in Ameerpet.",
      coursetime: "New Batch Starts On ",
      branch: "Ameerpet",
      cousedate: "Date :11/02/2026",
      courselink:
        "/courses/best-full-stack-java-development-course-training-institute",
    },
    {
      id: 3,
      vectorimg: data_science,
      course: "Data Science",
      course_content:
        "Teks Academy offers the top Data Science course in Ameerpet, Hyderabad, covering Python, Machine Learning, and Data Analytics. Guided by industry experts, the course includes globally recognized certification to boost your profile. ",
      coursetime: "New Batch Starts On ",
      branch: "Ameerpet",
      cousedate: "Date :11/02/2026",
      courselink: "/courses/best-data-science-course-training-institute",
    },
    {
      id: 4,
      vectorimg: aws_dev,
      course: "AWS & DevOps",
      course_content:
        "This program equips you with the skills to deploy, manage, and scale applications on AWS. The AWS training in Ameerpet offers hands-on learning on industry experts, covering CI/CD pipelines and cloud infrastructure.",
      coursetime: "New Batch Starts On ",
      branch: "Ameerpet",
      cousedate: "Date :11/02/2026",
      courselink: "/courses/best-awsplusdevops-course-training-institute",
    },
    {
      id: 5,
      vectorimg: digital_Marketing,
      course: "Digital Marketing",
      course_content:
        "The digital marketing course in Ameerpet covers SEO, social media, content marketing, email campaigns, and more. Teks Academy's course in Vishakhapatnam includes real-time ad projects and mock interviews to make you job-ready.",
      coursetime: "New Batch Starts On ",
      branch: "Ameerpet",
      cousedate: "Date :11/02/2026",
      courselink: "/courses/best-digital-marketing-course-training-institute",
    },
    {
      id: 6,
      vectorimg: BIM,
      course: "BIM",
      course_content:
        "Teks Academy offers the top-rated BIM course in Hyderabad at Ameerpet’s leading training institute. Learn 3D modeling, coordination, and documentation through real-time internships to gain valuable AEC experience, build professional portfolio.",
      coursetime: "New Batch Starts On ",
      branch: "Ameerpet",
      cousedate: "Date :10/02/2026",
      courselink:
        "/courses/best-bim-building-information-modeling-course-training-institute",
    },
    {
      id: 7,
      vectorimg: auto_cad,
      course: "AutoCAD",
      course_content:
        "The AutoCAD training in Ameerpet is  provide you with a comprehensive understanding of computer-aided design. This AutoCAD course in Ameerpet also guides you through the intricacies of 2D and 3D drafting, modeling, and rendering.",
      coursetime: "New Batch Starts On ",
      branch: "Ameerpet",
      cousedate: "Date :10/02/2026",
      courselink: "/courses/best-autocad-course-training-institute",
    },
    {
      id: 8,
      vectorimg: revit,
      course: "Revit MEP",
      course_content:
        "Learn Revit MEP course at Teks Academy, the best training institute in Ameerpet (Hyderabad). Get trained in HVAC, electrical,plumbing system design with expert mentors industry-focused content that prepares you for in-demand MEP roles.",
      coursetime: "New Batch Starts On ",
      branch: "Ameerpet",
      cousedate: "Date :10/02/2026",
      courselink: "/courses/best-revit-mep-course-training-institute",
    },
    // { id: 9, vectorimg: BIM, course: 'Genarative AI', course_content: 'Master GenAI tools like ChatGPT, DALL·E & NLP. Learn prompt engineering and AI content creation with hands-on projects and expert mentoring at Teks Academy.', courselink: '/courses/best-bim-building-information-modeling-course-training-institute' },
    // { id: 10, vectorimg: auto_cad, course: 'Business Analytics', course_content: 'Master Excel, SQL, Power BI & data-driven decisions. This analytics program prepares you for analyst roles with hands-on tools and business intelligence techniques.', courselink: '/courses/best-autocad-course-training-institute' },
    // { id: 11, vectorimg: revit, course: 'Cyber Security', course_content: 'Gain skills in ethical hacking, firewalls, and network security. Learn tools like Wireshark, Metasploit, and SOC operations from certified trainers with placement support.', courselink: '/courses/best-revit-mep-course-training-institute' },
    // { id: 12, vectorimg: revit, course: 'SAP MM', course_content: 'Learn procurement, inventory management, invoice verification, and SAP tools from experts. Get real-time system access and job-ready training in SAP Materials Management.', courselink: '/courses/best-revit-mep-course-training-institute' },
  ];
  const ameerpetfaqs = [
    {
      title: "Which is the best software training institute in Ameerpet?",
      content:
        "Ameerpet is known for its software training institutes, and Teks Academy stands out for job-oriented programs like Full Stack Development, Data Science, Digital Marketing, and AWS & DevOps. With expert trainers, real-time projects, and 100% placement assistance, it’s one of the most trusted learning centers for IT careers.",
    },
    {
      title:
        "What are the most in-demand IT courses to learn in Ameerpet right now?",
      content:
        "The most in-demand courses in Ameerpet include Full Stack Python, Full Stack Java, Data Science, Digital Marketing, and AWS & DevOps. These programs help students build high-paying IT careers in web development, data analytics, and cloud automation.",
    },
    {
      title: "How much does it cost to do a software course in Ameerpet?",
      content:
        "Software course fees in Ameerpet generally range between ₹35,000 and ₹60,000, depending on the course and duration. Institutes like Teks Academy also provide EMI and Installment options to make professional education affordable for students.",
    },
    {
      title:
        "Which institute in Ameerpet offers both online and classroom training?",
      content:
        "Teks Academy Ameerpet offers flexible online and offline training options for students and working professionals. Learners can attend in-person classes or live interactive online sessions with the same expert trainers and project support.",
    },
    {
      title:
        "Which is the best institute in Ameerpet for Full Stack Python training?",
      content:
        "Teks Academy Ameerpet offers a top-rated Full Stack Python course that covers HTML, CSS, JavaScript, Django, and REST APIs. Students learn by building live projects and get job-ready skills for front-end and back-end development roles.",
    },
    {
      title:
        "Which is the best institute in Ameerpet for Data Science training?",
      content:
        "Teks Academy’s Data Science program trains students in Python, Machine Learning, Power BI, and AI tools. Learners gain hands-on experience through real-time datasets and guided projects aligned with industry requirements.",
    },
    {
      title: "What kind of job support does Teks Academy provide in Ameerpet?",
      content:
        "Teks Academy offers 100% placement support through resume building, mock interviews, HR sessions, and direct recruiter tie-ups. Students receive career guidance until they get placed in reputed IT companies in roles related to Full Stack, Data Science, or Cloud technologies.",
    },
    {
      title:
        "Can beginners without any coding knowledge join software training in Ameerpet?",
      content:
        "Yes! Teks Academy Ameerpet welcomes beginners from non-IT backgrounds. The courses start from scratch, covering basics of coding, logic building, and hands-on projects — helping students gain confidence and transform into job-ready IT professionals' step by step.",
    },
    {
      title: "Which courses in Ameerpet have the highest placement rate?",
      content:
        "Courses like Full Stack Development, Data Science, and AWS & DevOps have the highest placement rates in Ameerpet because of the growing demand in the IT job market. Teks Academy provides project-based learning to help students get placed faster.",
    },
    {
      title: "Why should I choose the Teks Academy Ameerpet for my IT career?",
      content:
        "Teks Academy Ameerpet provides the perfect mix of expert mentorship, AI-integrated learning, real-world projects, and 100% placement assistance. It’s the best institute in Ameerpet for students who want to build future-proof careers in Python, Data Science, and cloud-based technologies.",
    },
  ];

  const ameerpetGalleryData = [
    {
      id: 1,
      name: "Teks Gallery 1",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/1.webp",
    },
    {
      id: 2,
      name: "Teks Gallery 2",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/2.webp",
    },
    {
      id: 3,
      name: "Teks Gallery 3",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/3.webp",
    },
    {
      id: 4,
      name: "Teks Gallery 4",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/4.webp",
    },
    {
      id: 5,
      name: "Teks Gallery 5",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/5.webp",
    },
    {
      id: 6,
      name: "Teks Gallery 6",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/6.webp",
    },
    {
      id: 7,
      name: "Teks Gallery 7",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/7.webp",
    },
    {
      id: 8,
      name: "Teks Gallery 8",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/8.webp",
    },
    {
      id: 9,
      name: "Teks Gallery 9",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/9.webp",
    },
    {
      id: 10,
      name: "Teks Gallery 10",
      role: "Designer",
      imgsrc:
        "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/ameerpet/10.webp",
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

  const FooterData = {
    Branch: "Ameerpet",

    phone: "+91 7815924610",
    mailid: "support@teksacademy.com",
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Teks Academy",
    image:
      "https://teksacademy.com/_next/image?url=https%3A%2F%2Fteksacademynewwebsite.s3.ap-south-1.amazonaws.com%2Fassets%2Fimg%2Fcontactusimg%2Fameerpet.webp&w=1080&q=75",
    "@id": "",
    url: "https://teksacademy.com/branch/best-software-training-institute-ameerpet",
    telephone: "+91-7815924610",
    priceRange: "30000",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Ground Floor (G2), Sree Swathi Anukar Building, Kumar Basti, 2nd besides of the Passport Office",
      addressLocality: "Ameerpet",
      postalCode: "500016",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 17.4369417,
      longitude: 78.4471287,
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
              <Gallery galleryData={ameerpetGalleryData} />
            </li>
            {/* <li><Blog /></li> */}

            <li>
              <FeaturedIn />
            </li>

            <li>
              <div className="main_container">
                <div className="flex justify-center items-center w-full">
                  <div className="mt-6 relative flex flex-col items-center">
                    <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                      <span className="text-[#2A619D]">Explore&nbsp;</span>
                      <span>Ameerpet Branch</span>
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
                      Ameerpet is famous for IT training and Teks Academy stands
                      out as the best software training institute in Ameerpet.
                      Our advanced IT trainings offers you top IT courses such
                      as Digital Marketing, Full Stack Java, Python, AWS &
                      DevOps, and Data Science. This branch is ideal for
                      students because it’s surrounded by tech-focused people,
                      great transport, and endless learning opportunities.
                    </div>
                    <div className="3xl:leading-9 font-light text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                      At Teks Academy, students benefit from 100% placement
                      assistance, hands-on internships, and industry-level
                      certifications that prepare them for real jobs. Our expert
                      trainers make learning easy, practical, and
                      career-oriented. With the right mix of theory and
                      real-time projects, we help students build the confidence
                      and skills they need. Whether you're a beginner or
                      upgrading your tech knowledge, Teks Academy’s Ameerpet is
                      the best place to shape your IT future.
                    </div>
                  </div>

                  <div className="h-[450px] w-full lg:w-1/2 px-5 p-3">
                    {/* <div className="hidden md:block w-1/2  md:w-1/2 h-[400px] md:h-[400px] rounded-lg"> */}
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.4751492379924!2d78.44713050000001!3d17.436957799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91afbd479595%3A0x15a95bea860888d8!2sTeks%20Academy!5e0!3m2!1sen!2sin!4v1745987449870!5m2!1sen!2sin"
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
            <Accordian data={ameerpetfaqs} />
          </ul>
        </section>
      </div>
    </>
  );
};

export default ameerpet;
