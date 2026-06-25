
import AboutTeks from '@/app/components/AboutTeks';
import Awards from '@/app/components/Awards';
import Blog from '@/app/components/Blog';
import Branchname from '@/app/components/Branchname';
import CourseDetails from '@/app/components/CourseDetails';
import Excel from '@/app/components/Excel';
import FeaturedIn from '@/app/components/FeaturedIn';
import Gallery from '@/app/components/Gallery';
import Iitguwathi from '@/app/components/Iitguwathi';
import Nutshell from '@/app/components/Nutshell';
import Successstories from '@/app/components/Successstories';

const python = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/python.webp';
const fullstack = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/fullstack.webp';
const data_science = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_science.webp';
const data_analytics = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_analytics.webp';
const BIM = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/BIM.webp';
const revit = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/revit.webp';
const auto_cad = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/auto_cad.webp';
const aws_dev = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp';

export const metadata = {
  title: "Best Software Course Training Institute in Salem",
  description: "Get job-ready at Teks Academy Salem. Software courses with projects & placement support."
};
const salemgallery =  [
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
const salem = () => {
  // console.log(CourseData ,"sss")
  const branchData = {
    Branch: 'Salem', title: "Best Software Training Institute in Salem-Tamil Nadu ", Rating: "5.0",
    Reviews: "2025 Reviews",
    about: "Salem – “The Emerging Tech Hub of Tamil Nadu” – is now home to Teks Academy, the leading software training institute in Salem. Known for its growing industrial and IT presence, Salem is becoming a prime destination for students and professionals eager to upskill in the latest technologies. With a strong manufacturing and automotive industry, the city is evolving into a hub for software and IT development, making it an ideal location for learning in-demand tech skills."
  }
  const courselist = [
    // { id: 1, vectorimg: python, course: 'Full Stack Python', course_content: 'hi',courselink: '/courses/best-full-stack-java-development-course-training-institute' },
    // { id: 2, vectorimg: fullstack, course: 'Full Stack Java', course_content: 'This intensive Java full stack developer course in Ameerpet program covers both front-end and back-end development, equipping you with skills in Java, Spring, Hibernate,', courselink: '/courses/best-full-stack-java-development-course-training-institute' },
    // { id: 3, vectorimg: data_science, course: 'Data Science', course_content: 'Data science course in Ameerpet, designed to equip you with essential skills in data analysis, machine learning, and statistical modeling, this course offers hands-on experience ', courselink: '/courses/best-data-science-course-training-institute' },
    { id: 4, vectorimg: data_analytics, course: 'Data Analytics', course_content: 'Teks Academy’s Data Analytics course in Salem focuses on Excel BI, Power BI dashboards, SQL automation, and data wrangling. With hands-on tools and expert trainers, this top course offers advanced training and full placement support.',coursetime:"New Batch Starts On ",
cousedate:'Date :10/02/2026', branch:"Salem",courselink: '/courses/best-data-analytics-course-training-institute' },
    { id: 5, vectorimg: BIM, course: 'BIM', course_content: 'The best BIM course in Salem by Teks Academy covers 4D/5D BIM, Revit Architecture, and coordination workflows. Advanced training, expert trainers, and mock interviews help you become job-ready through project-based learning.',coursetime:"New Batch Starts On ",
cousedate:'Date :10/02/2026', branch:"Salem",courselink: '/courses/best-bim-building-information-modeling-course-training-institute' },
    { id: 6, vectorimg: revit, course: 'Revit MEP', course_content: 'Get advanced Revit MEP training at Teks Academy, Salem’s best institute. This course covers HVAC load calculation, electrical paneling, clash detection, with expert guidance, project-based learning, and 100% job assistance for core MEP roles.',coursetime:"New Batch Starts On ",
cousedate:'Date :10/02/2026', branch:"Salem",courselink: '/courses/best-revit-mep-course-training-institute' },
    { id: 7, vectorimg: auto_cad, course: 'AutoCAD', course_content: 'Advance your design career with the best AutoCAD course at Teks Academy, Salem. Learn 2D to 3D transitions, dynamic blocks, and sheet sets. With expert trainers and relevant curriculum, we offer advanced training in Salem with job assistance.',coursetime:"New Batch Starts On ",
cousedate:'Date :10/02/2026', branch:"Salem",courselink: '/courses/best-autocad-course-training-institute' },
    // { id: 8, vectorimg: aws_dev, course: 'AWS & DevOps', course_content: 'This program equips you with the skills to deploy, manage and scale applications on the AWS platform. The AWS training in Ameerpet provides an opportunity for experiential learning from industry experts and CI/CD pipelines and infrastructure.', courselink: '/courses/best-awsplusdevops-course-training-institute' },
    // { id: 9, vectorimg: idea, course: '3DS Max', course_content: 'This course is tailored to help you master the art of 3D modeling, rendering, and animation. 3ds max training institute in Ameerpet, Hyderabad offers an in-depth understanding of the tools and techniques needed to create stunning visual effects and professional-grade animations.',courselink:'/courses/best-full-stack-python-development-course-training-institute'  }
  ]
 const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Teks Academy",
  image: "https://teksacademy.com/_next/image?url=https%3A%2F%2Fteksacademynewwebsite.s3.ap-south-1.amazonaws.com%2Fassets%2Fimg%2Fcontactusimg%2Fameerpet.webp&w=1080&q=75",
  "@id": "",
  url: "https://teksacademy.com/branch/best-software-training-institute-salem",
  telephone: "+91 9281466365",
  priceRange: "30000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "D. No B 26 Rajaji street Swarnapuri salem",
    addressLocality: "Salem",
    postalCode: "636004",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 11.6720213,
    longitude: 78.1384661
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
            <li><Nutshell courseData={false} /></li>
            <li><Successstories /></li>
            <li><Awards /></li>
            <li><Gallery galleryData={salemgallery} /></li>
            
            <li><FeaturedIn /></li>
            {/* <li><Blog /></li> */}
            {/* <li>
              <div className="main_container ">
                <div className="flex justify-center items-center w-full">
                  <div className="mt-6 relative flex flex-col items-center">
                    <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                      <span className="text-[#2A619D]">Explore&nbsp;</span>
                      <span>Salem Branch</span>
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
                    Looking for the top training institute in Tamil Nadu to build a successful IT career? Here we are, 
                    Teks Academy - the advanced software training institute in Salem, is the right place for you. Located in one of 
                    Tamil Nadu’s growing education hubs, our Salem branch is perfect for students aiming to master the latest in-demand skills.
                     Known as a rising destination for top IT training, Salem offers the right environment, 
                    and Teks Academy adds the expert touch with job-ready courses like BIM, Revit MEP, Data Analytics, and AutoCAD.  
                    </div>
                    <div className="3xl:leading-9 font-light text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    We stand out with real-time internships, expert trainers, regular weekly assessments, and an up-to-date curriculum 
                    designed to meet industry standards. Whether you are a student or working professional, this is your chance to learn from
                     the best. 
                    Choose Teks Academy Salem that led to real growth and job opportunities. Let your tech journey begin here at your place. 
                    </div>
                  </div>

                  <div className="h-[450px] w-full lg:w-1/2 px-5 p-3">
                    
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.4751492379924!2d78.44713050000001!3d17.436957799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91afbd479595%3A0x15a95bea860888d8!2sTeks%20Academy!5e0!3m2!1sen!2sin!4v1745987449870!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 2 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </div>
            </li> */}
          </ul>
        </section>
      </div>
    </>
  )
}
export default salem