
import AboutTeks from '@/app/components/AboutTeks'
import Gallery from '@/app/components/Gallery';
import Blog from '@/app/components/Blog'
import Branchname from '@/app/components/Branchname'
import CourseDetails from '@/app/components/CourseDetails'
import Excel from '@/app/components/Excel'
import FeaturedIn from '@/app/components/FeaturedIn'
import Iitguwathi from '@/app/components/Iitguwathi'
import Nutshell from '@/app/components/Nutshell'
import Successstories from '@/app/components/Successstories';
import Awards from '@/app/components/Awards';
import Accordion from '@/app/components/Accordian';
const python = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/python.webp';
const fullstack = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/fullstack.webp';
const data_science = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_science.webp';
const data_analytics = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_analytics.webp';
const BIM = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/BIM.webp';
const revit = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/revit.webp';
const auto_cad = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/auto_cad.webp';
const aws_dev = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp';
const digital_Marketing = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/digital_Marketing.webp";
export const metadata = {
  title: "Best Software Training Institute in Mehdipatnam",
  description: "Master software skills at Teks Academy Mehdipatnam. Career-oriented training & placements."
};


const mehdipatnamFaqs = [
  {
    title: "Which is the best software training institute in Mehdipatnam?",
    content:
      "Teks Academy Mehdipatnam is one of the best software training institutes near Mehdipatnam Bus Depot, offering hands-on IT training, expert faculty, and 100% placement support for students aiming to start a successful tech career in Hyderabad.",
  },
  {
    title: "What are the popular courses offered at Teks Academy Mehdipatnam?",
    content:
      "At Teks Academy Mehdipatnam, you can learn top-demand courses like Full Stack Python, Full Stack Java, Data Science, Digital Marketing, AWS & DevOps, AutoCAD, BIM, and Revit MEP — all designed to make you job-ready.",
  },
  {
    title: "Which is the best Python Full Stack course near Mehdipatnam?",
    content:
      "The Full Stack Python course at Teks Academy Mehdipatnam covers Python, Django, HTML, CSS, JavaScript, and real-time projects. It’s ideal for students who want to build strong web development skills and secure IT placements in Hyderabad.",
  },
  {
    title: "Which is the best Full Stack Java course near Mehdipatnam?",
    content:
      "Teks Academy Mehdipatnam provides the best Full Stack Java course with practical training on Core Java, Spring Boot, Hibernate, and front-end technologies. Students gain hands-on project experience and placement guidance to become professional Java developers.",
  },
  {
    title: "Which institute offers the best Data Science course in Mehdipatnam?",
    content:
      "Teks Academy Mehdipatnam offers advanced Data Science training with Python, Machine Learning, Power BI, and AI tools. This program helps students gain real-time experience and prepares them for high-paying data-driven careers.",
  },
  {
    title: "Which is the best Digital Marketing training institute in Mehdipatnam?",
    content:
      "Teks Academy Mehdipatnam provides a complete Digital Marketing course covering SEO, Google Ads, social media, and Analytics. Ideal for freshers and professionals who want to master online marketing skills with practical learning.",
  },
  {
    title: "Which are the best AWS & DevOps training in Mehdipatnam?",
    content:
      "At Teks Academy Mehdipatnam, our AWS & DevOps course focuses on cloud deployment, CI/CD, and automation tools. Students learn hands-on through live projects and get trained for AWS certifications and cloud jobs.",
  },
  {
    title: "Which is the best AutoCAD training institute near Mehdipatnam?",
    content:
      "Teks Academy Mehdipatnam provides the best AutoCAD training for civil, mechanical, and electrical students, covering 2D and 3D design. The course includes real-time projects to help students become industry-ready designers.",
  },
  {
    title: "Where can I learn BIM and Revit MEP courses in Mehdipatnam?",
    content:
      "Teks Academy Mehdipatnam offers BIM and Revit MEP courses that train students in building modeling, MEP systems, and architectural design — perfect for civil and mechanical engineering graduates looking to enter the construction tech industry.",
  },
  {
    title: "What is the duration of software courses at Teks Academy Mehdipatnam?",
    content:
      "Course duration varies from 2 to 6 months depending on the course type — Full Stack, Data Science, or AutoCAD. Every program includes real-time project training and mock interviews for better placement results.",
  },
];


const mehdipatnamgallery =  [
    { id: 1, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image3.webp" },
    { id: 2, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image4.webp" },
    { id: 3, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image5.webp" },
    { id: 4, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image6.webp" },
    { id: 5, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image7.webp" },
    { id: 6, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image8.webp" },
    { id: 7, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image9.webp" },
    { id: 8, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image10.webp" },
    { id: 9, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image11.webp" },
    { id: 10, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image12.webp" },
    { id: 11, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image41.webp" },
    { id: 12, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image14.webp" },
    { id: 13, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image15.webp" },
    { id: 14, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image16.webp" },
    { id: 15, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image24.webp" },
  ];

const mehdipatnam = () => {
  const branchData = {
    Branch: 'Mehdipatnam', title: "Best Software Training Institute in Mehdipatnam", Rating: "5.0     ",
    Reviews: "2129 Reviews",
    about: "Mehdipatnam - “The Epicenter of Innovation” - Now features Teks Academy, the leading the top software training institute Mehdipatnam, known for its thriving tech community, is a popular destination for aspiring IT professionals. It has gained a reputation as a vital tech corridor in city. With the rise of the IT Sector, automobile and other production and manufacturing industries to the region and nearby areas like Balanagar, Jeedimetla, Kukatpally has become a magnet for students seeking to master programming languages and other cutting-edge skills in advanced Courses Python, Java, AWS &DevOps, Salesforce, AutoCAD, BIM and Revit etc.,"
  }
  const courselist = [
    { id: 1, vectorimg: python, course: 'Full Stack Python', course_content: 'Advance your career with the best Full Stack Python course in Hyderabad at Teks Academy, Mehdipatnam. Learn Django, Flask, databases, and frontend technologies through hands-on training with internship opportunities for real experience.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:"Mehdipatnam",courselink: '/courses/best-full-stack-python-development-course-training-institute' },
    { id: 2, vectorimg: fullstack, course: 'Full Stack Java', course_content: 'Teks Academy offers the best Full Stack Java course in Hyderabad at its Mehdipatnam training institute. This advanced training covers microservices, RESTful APIs, and UI frameworks, supported by flexible online learning from anywhere.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:"Mehdipatnam",courselink: '/courses/best-full-stack-java-development-course-training-institute' },
    { id: 3, vectorimg: data_science, course: 'Data Science', course_content: 'Teks Academy in Mehdipatnam offers the best Data Science course in Hyderabad with training in AI, NLP, and Machine Learning. Learners benefit from assessments that ensure growth and understanding across data-driven modules.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:"Mehdipatnam",courselink: '/courses/best-data-science-course-training-institute' },
    { id: 4, vectorimg: aws_dev, course: 'AWS & DevOps', course_content: 'Teks Academy offers the top AWS & DevOps course in Hyderabad at Mehdipatnam. Get advanced training in CI/CD, cloud infrastructure, and containerization, with mock interviews to help you confidently clear technical rounds.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:"Mehdipatnam",courselink: '/courses/best-awsplusdevops-course-training-institute' },
    { id: 5, vectorimg: digital_Marketing, course: 'Digital Marketing', course_content: 'The comprehensive digital marketing course in Mehdipatnam covers SEO, social media, content marketing, email campaigns, and more. Teks Academy’s top course includes real-time ad campaigns, mock interviews, and job readiness training.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:"Mehdipatnam",courselink: '/courses/best-digital-marketing-course-training-institute' },
    { id: 6, vectorimg: BIM, course: 'BIM', course_content: 'Teks Academy’s best BIM course in Hyderabad at Mehdipatnam focuses on 4D/5D workflows, Revit modeling, and coordination. Expert trainers guide you through construction lifecycle and project-based applications with industry accuracy.',coursetime:"New Batch Starts on ",
cousedate:'Date :10/02/2026', branch:"Mehdipatnam",courselink: '/courses/best-bim-building-information-modeling-course-training-institute' },
    { id: 7, vectorimg: auto_cad, course: 'AutoCAD', course_content: 'Enroll in the best AutoCAD course in Hyderabad at Teks Academy, Mehdipatnam. This advanced training covers 2D/3D drafting, layer management, and block editing, along with career guidance, resume-building, and interview preparation.',coursetime:"New Batch Starts on ",
cousedate:'Date :10/02/2026', branch:"Mehdipatnam",courselink: '/courses/best-autocad-course-training-institute' },
    { id: 8, vectorimg: revit, course: 'Revit MEP', course_content: 'Enroll in the best AutoCAD course in Hyderabad at Teks Academy, Mehdipatnam. Explore advanced Revit MEP training in HVAC, electrical, and piping. This expert-designed course includes placement support to prepare you for job-ready MEP roles.',coursetime:"New Batch Starts on ",
cousedate:'Date :10/02/2026', branch:"Mehdipatnam",courselink: '/courses/best-revit-mep-course-training-institute' },
  ]
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Teks Academy",
  "image": "https://teksacademy.com/_next/image?url=https%3A%2F%2Fteksacademynewwebsite.s3.ap-south-1.amazonaws.com%2Fassets%2Fimg%2Fcontactusimg%2Fmehi.webp&w=1080&q=75",
  "@id": "",
  "url": "https://teksacademy.com/branch/best-software-training-institute-mehdipatnam",
  "telephone": "+ 91 9866047567",
  "priceRange": "30000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1st Floor, Safa Arcade, Asif Nagar, Mehdipatnam",
    "addressLocality": "Mehdipatnam,",
    "postalCode": "500028",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 17.3957847,
    "longitude": 78.4311944
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "09:00",
    "closes": "18:30"
  },
  "sameAs": [
    "https://www.instagram.com/teks_academy/",
    "https://www.linkedin.com/company/teks-academy/posts/?feedView=all"
  ]
};
  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
      <Branchname branchData={branchData} />
      <div>
        <section className='section'>
          <ul>
            <li><CourseDetails courselist={courselist} /></li>
            {/* <li><Iitguwathi /></li> */}
            <li><Excel /></li>
            <li><AboutTeks /></li>
            <li><Nutshell courseData={false} /></li>
            <li><Successstories /></li>
            <li><Awards /></li>
            <li><Gallery galleryData={mehdipatnamgallery}/></li>
           
            <li><FeaturedIn /></li>
             {/* <li><Blog /></li> */}
             <li>
              <div className="main_container ">
                <div className="flex justify-center items-center w-full">
                  <div className="mt-6 relative flex flex-col items-center">
                    <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                      <span className="text-[#2A619D]">Explore&nbsp;</span>
                      <span>Mehdipatnam Branch</span>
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
                    Looking for the top IT training institute in Mehdipatnam? Teks Academy’s Mehdipatnam 
                    branch is the right choice for not only the students but also the job seekers aiming to build a strong career in tech.
                     This is a well-connected and student-friendly area, known for its academic environment and rising demand for IT coaching.
                      As an advanced software training institute in Mehdipatnam, we offer in-demand and 
                    top courses like Full Stack Java, Python, Digital Marketing, AWS & DevOps, Data Science, and more 30+ courses.  
                    </div>
                    <div className="3xl:leading-9 font-light text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    With our expert trainers, real-time projects, and an advanced curriculum, we make learning very simple. Students 
                    at our Mehdipatnam branch benefit from hands-on training, flexible batches, and 100% placement assistance to crack
                     top company interviews. Whether you are a beginner or upgrading your skills, we are here to guide you at every step. 
                     Choose success, 
                    choose Teks Academy Mehdipatnam – where your IT career begins. 
                    </div>
                  </div>

                  <div className="h-[500px] w-full lg:w-1/2 px-5 p-3">
                    {/* <div className="hidden md:block w-1/2  md:w-1/2 h-[400px] md:h-[400px] rounded-lg"> */}
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.360514178574!2d78.43685447390608!3d17.39447810260337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97aa5df7f053%3A0x1c2ebbd062eb679f!2sTeks%20Academy!5e0!3m2!1sen!2sin!4v1746622993211!5m2!1sen!2sin"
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
            <Accordion data={mehdipatnamFaqs} />
          </ul>
        </section>
      </div>
    </>
  )
}
export default mehdipatnam