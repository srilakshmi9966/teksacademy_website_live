
import AboutTeks from '@/app/components/AboutTeks';
import Gallery from '@/app/components/Gallery';
import Blog from '@/app/components/Blog';
import Branchname from '@/app/components/Branchname';
import CourseDetails from '@/app/components/CourseDetails';
import Excel from '@/app/components/Excel';
import FeaturedIn from '@/app/components/FeaturedIn';
import Iitguwathi from '@/app/components/Iitguwathi';
import Nutshell from '@/app/components/Nutshell';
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
  title: "Best Software Training Institute in dilsukhnagar",
  description: "Train for IT careers at Teks Academy dilsukhnagar. Real-time projects & placement services."
};
const dilsukhnagar = () => {
  const branchData = { Branch: ' dilsukhnagar', Rating: "5.0",
    Reviews: "1326 Reviews", title: "Best Software Training Institute in dilsukhnagar", about: "dilsukhnagar – “Educational Hub of Hyderabad” – is now home to Teks Academy, the leading software training institute in dilsukhnagar, Hyderabad. Known for its bustling student community and educational institutions, dilsukhnagar has become a hotspot for learners seeking quality education and training. With the influx of IT companies and the demand for skilled professionals, Teks Academy stands out by offering comprehensive software training programs." }
  const courselist = [
    { id: 1, vectorimg: python, course: 'Full Stack Python', course_content: 'The top Python full stack course in Hyderabad by Teks Academy covers Python basics, Django, Flask, and database integration. As the best institute in dilsukhnagar, we provide hands-on learning and expert trainers to guide your journey.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:" dilsukhnagar",courselink: '/courses/best-full-stack-python-development-course-training-institute' },
    { id: 2, vectorimg: fullstack, course: 'Full Stack Java', course_content: 'This intensive Java training in dilsukhnagar covers front-end and back-end development, equipping you with skills in Spring, Hibernate, Angular, React, and more. Teks Academy is a top Java coaching center in dilsukhnagar with 100% placement support.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:" dilsukhnagar",courselink: '/courses/best-full-stack-java-development-course-training-institute' },
    { id: 3,vectorimg: data_science, course: 'Data Science', course_content: 'Teks Academy, the best software training institute in dilsukhnagar, offers the top Data Science course in Hyderabad, covering Python, Machine Learning, and Data Analytics. Learn from expert trainers to stay ahead in today’s data-driven market.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:" dilsukhnagar",courselink: '/courses/best-data-science-course-training-institute'},
    { id: 4, vectorimg: aws_dev, course: 'AWS & DevOps', course_content: 'Learn AWS and DevOps from Teks Academy – the best institute in dilsukhnagar. This top course in Hyderabad covers cloud architecture, CI/CD pipelines, and monitoring tools, with an industry-relevant curriculum tailored for real-world application.',coursetime:"New Batch Starts On",
cousedate:'Date :11/02/2026', branch:" dilsukhnagar",courselink: '/courses/best-awsplusdevops-course-training-institute'},
    { id: 5,vectorimg: digital_Marketing, course: 'Digital Marketing', course_content: 'The digital marketing course in dilsukhnagar covers SEO, social media, content marketing, email campaigns, and more. Teks Academy’s top course also includes real-time ad campaigns, mock interviews, and job readiness training.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:" dilsukhnagar",courselink: '/courses/best-digital-marketing-course-training-institute'  },
    { id: 6, vectorimg: BIM, course: 'BIM', course_content: 'Learn BIM from the best institute in dilsukhnagar – Teks Academy. This top BIM course in Hyderabad covers 3D modeling, project coordination, and lifecycle management, with hands-on projects to build real-world expertise and boost your profile.',coursetime:"New Batch Starts On ",
cousedate:'Date :10/02/2026', branch:" dilsukhnagar",courselink: '/courses/best-bim-building-information-modeling-course-training-institute' },
    { id: 7, vectorimg: auto_cad, course: 'AutoCAD', course_content: 'The best AutoCAD training in dilsukhnagar is here at Teks Academy. This top course in Hyderabad covers 2D drafting, 3D modeling, and design basics, guided by expert trainers for a skill-boosting learning experience in engineering and architecture design.',coursetime:"New Batch Starts On",
cousedate:'Date :10/02/2026', branch:" dilsukhnagar",courselink: '/courses/best-autocad-course-training-institute' },
    { id: 8, vectorimg: revit, course: 'Revit MEP', course_content: 'Teks Academy delivers the top Revit MEP course in Hyderabad, covering HVAC, electrical, and plumbing designs. As the best institute in dilsukhnagar, we equip students with industry skills, mock interviews, and career support.',coursetime:"New Batch Starts On",
cousedate:'Date :10/02/2026', branch:" dilsukhnagar",courselink: '/courses/best-revit-mep-course-training-institute' },
 ]

 const dilsukhnagarFaqs = [
  {
    title: "I’m a beginner in coding. Which is the best software training institute in Dilsukh Nagar to start learning?",
    content:
      "If you’re new to IT, Teks Academy Dilsukh Nagar is the best place to begin. It offers beginner-friendly programs like Full Stack Python, Full Stack Java, and Data Science, taught by experienced trainers who guide you from basics to advanced levels with real projects.",
  },
  {
    title: "How can I start a career in software development after 12th or degree from Dilsukh Nagar?",
    content:
      "Students in Dilsukhnagar can start their IT career by enrolling in courses like Full Stack Development, Python, or Java at Teks Academy. These programs help freshers build strong foundations and gain practical exposure through hands-on coding sessions.",
  },
  {
    title: "What are the trending software courses for students in Dilsukh Nagar?",
    content:
      "Some of the trending courses among students in Dilsukhnagar are Full Stack Python, Full Stack Java, Data Science, Digital Marketing, and AWS & DevOps. These are career-building programs that prepare you for high-demand tech roles.",
  },
  {
    title: "Does Teks Academy Dilsukhnagar offer placement support for freshers?",
    content:
      "Yes. Teks Academy Dilsukh Nagar provides 100% placement assistance, including resume building, interview preparation, and internship guidance — especially designed for fresh graduates and career starters.",
  },
  {
    title: "Which is the most affordable software training institute in Dilsukh Nagar?",
    content:
      "If you’re looking for quality training at a reasonable fee, Teks Academy Dilsukhnagar offers affordable course pricing and installment plans, making professional learning accessible to students from all backgrounds.",
  },
  {
    title: "How is the Full Stack Python course structured at Teks Academy Dilsukh Nagar?",
    content:
      "The Full Stack Python training in Dilsukhnagar includes modules like HTML, CSS, JavaScript, Django, and REST APIs. Students get to build real-world projects while learning full website development end to end.",
  },
  {
    title: "Can non-IT students learn Data Science in Dilsukhnagar?",
    content:
      "Absolutely. The Data Science course at Teks Academy Dilsukhnagar is beginner-friendly and starts with Python fundamentals, followed by Machine Learning, Power BI, and AI tools — perfect for students from non-technical backgrounds.",
  },
  {
    title: "Is Digital Marketing a good career for students in Dilsukhnagar?",
    content:
      "Yes, Digital Marketing is one of the most in-demand skills in Hyderabad. Teks Academy Dilsukhnagar teaches SEO, Google Ads, Social Media Marketing, and Analytics — helping students earn while they learn through freelance projects.",
  },
  {
    title: "What is the duration of software training courses in Dilsukhnagar?",
    content:
      "Most courses at Teks Academy Dilsukhnagar range from 3 to 6 months, depending on the program. Full Stack and Data Science take around 6-8 months, while Digital Marketing and AWS complete within 3–6 months.",
  },
  {
    title: "Does Teks Academy Dilsukhnagar provide online classes?",
    content:
      "Yes. The Dilsukhnagar branch provides both classroom and online learning options with live trainer interaction, recorded videos, and lifetime access to learning materials.",
  },
];


 const dilsukhnagargallery= [ 
    { id: 1, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/1.webp" },
    { id: 2, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/2.webp" },
    { id: 3, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/3.webp" },
    { id: 4, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/4.webp" },
    { id: 5, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/5.webp" },
    { id: 6, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/6.webp" },    
    { id: 7, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/7.webp" },
    { id: 8, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/8.webp" },
    { id: 9, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/9.webp" },
    { id: 10, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/branches-gallery/dilsukhnagar/10.webp" },
    
{ id: 11, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image3.webp" },
    { id: 12, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image4.webp" },
    { id: 13, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image5.webp" },
    { id: 14, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image6.webp" },
    { id: 15, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image7.webp" },
 ];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Teks Academy",
  image: "https://teksacademy.com/_next/image?url=https%3A%2F%2Fteksacademynewwebsite.s3.ap-south-1.amazonaws.com%2Fassets%2Fimg%2Fcontactusimg%2Fdilsukhnagar.webp&w=1080&q=75",
  "@id": "",
  url: "https://teksacademy.com/branch/best-software-training-institute-dilsukhnagar",
  telephone: "+91 7815924700",
  priceRange: "30000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dilsukh Nagar Main Rd, above Poornima Furnitures, opp. Pillar No 1521",
    addressLocality: "Dilsukh Nagar",
    postalCode: "500060",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 17.3686329,
    longitude: 78.5262363
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    opens: "09:00",
    closes: "18:30"
  },
  sameAs: [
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
            <li><Nutshell courseData={false}/></li>
            <li><Successstories /></li>
            <li><Awards /></li>
            <li><Gallery galleryData={dilsukhnagargallery} /></li>
           
            <li><FeaturedIn /></li>
             {/* <li><Blog /></li> */}
             <li>
              <div className="main_container ">
            <div className="flex justify-center items-center w-full">
              <div className="mt-6 relative flex flex-col items-center">
                <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                  <span className="text-[#2A619D]">Explore&nbsp;</span>
                  <span>dilsukhnagar Branch</span>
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
                    Teks Academy is proud to bring top-class tech training to dilsukhnagar, one of Hyderabad’s most vibrant student zones. Known for its educational crowd and easy travel options, this area is perfect for learners chasing their IT dreams. As the top software training institute in India, we provide advanced IT training in dilsukhnagar for career-boosting courses like Full Stack Java, Full Stack Python, Data Science, AWS & DevOps, and many more job offering courses.
                    </div>
                    <div className="3xl:leading-9 font-light text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    We offer flexible learning so that you can choose either online or offline training, live internships, and valuable industry-based certifications to make you job ready. With our expert trainers practical teaching methods and real-time projects, we help you master today’s in-demand skills. Teks Academy’s dilsukhnagar branch is your gateway to success, if your are dreaming for a successful IT career. 
                    </div>
                  </div>
     
              <div className="h-[450px] w-full lg:w-1/2 px-5 p-3">
              {/* <div className="hidden md:block w-1/2  md:w-1/2 h-[400px] md:h-[400px] rounded-lg"> */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4725.1555931748535!2d78.5175862!3d17.3690089!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99fb816eefaf%3A0x5ca191a341158c05!2sTeks%20academy!5e1!3m2!1sen!2sin!4v1746619805696!5m2!1sen!2sin"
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
            <Accordion  data={dilsukhnagarFaqs} />
          </ul>
        </section>
      </div>
    </>
  )
}
export default dilsukhnagar