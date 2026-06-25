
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
const salesforce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/salesforce.webp";
const digital_Marketing = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/digital_Marketing.webp";
const aws_dev = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp';
const software_tools = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/software_tools.webp";
export const metadata = {
  title: "Best Software Training Institute in Kukatpally",
  description: "Upskill with industry-ready courses at Teks Academy Kukatpally. Placement support available."
};

 const kukatpallyFaqs = [
  {
    title: "Which is the best software training institute near Kukatpally and KPHB?",
    content:
      "Teks Academy Kukatpally is one of the top-rated software training institutes near KPHB Metro. It offers job-oriented programs like Full Stack Python, Full Stack Java, Data Science, Digital Marketing, and AWS & DevOps, with expert mentorship and placement assistance.",
  },
  {
    title: "I’m a degree student near JNTU. Which course is best for getting an IT job quickly?",
    content:
      "If you’re studying or just completed your degree near JNTU Kukatpally, the Full Stack Java and Data Science courses at Teks Academy Kukatpally are perfect for quick IT placements. These job-oriented programs emphasize real-time projects, interview preparation, and internship support — helping freshers get placed in top IT companies within 4–6 months of training.",
  },
  {
    title: "What are the most in-demand IT courses in Kukatpally right now?",
    content:
      "Students in Kukatpally mostly prefer Full Stack Python, Full Stack Java, Data Science, Digital Marketing, and Cloud & DevOps. These courses open high-paying job opportunities across Hyderabad’s tech companies.",
  },
  {
    title: "Does Teks Academy Kukatpally provide placement support for freshers?",
    content:
      "Yes. The placement cell at Teks Academy Kukatpally helps students prepare with mock interviews, aptitude tests, and resume sessions. Many learners have been placed in leading MNCs within months of completing their course.",
  },
  {
    title: "Which is the best course for beginners to start an IT career in Kukatpally?",
    content:
      "For students from non-IT backgrounds or those new to coding, Full Stack Python and Digital Marketing courses at Teks Academy Kukatpally are ideal. These beginner-friendly programs build strong foundational skills before introducing advanced tools like Django, APIs, or Google Ads.",
  },
  {
    title: "How much do software training courses cost in Kukatpally?",
    content:
      "Course fees at Teks Academy Kukatpally usually range from ₹35,000 to ₹60,000, depending on duration and specialization. EMI and instalment options are also available for students who need flexible payment methods.",
  },
  {
    title: "Which is the best place to learn Full Stack Python in Kukatpally?",
    content:
      "Teks Academy Kukatpally offers the most comprehensive Full Stack Python training, covering HTML, CSS, JavaScript, Django, and REST APIs. Students build complete live projects and gain full-stack web development experience.",
  },
  {
    title: "Where can I learn Full Stack Java training near KPHB Metro?",
    content:
      "You can join Teks Academy Kukatpally, located near KPHB Metro Station, for an in-depth Full Stack Java course. It includes Core Java, JDBC, Spring Boot, and ReactJS — preparing you for Java developer and software engineer roles.",
  },
  {
    title: "What makes Data Science training at Kukatpally unique?",
    content:
      "At Teks Academy Kukatpally, the Data Science course blends Python, Machine Learning, Power BI, and AI tools. Students work on real-time datasets and industry projects, gaining hands-on analytical experience that recruiters value.",
  },
  {
    title: "Is Digital Marketing a good career choice for students in Kukatpally?",
    content:
      "Yes! Digital Marketing training in Kukatpally is ideal for creative-minded students. Teks Academy teaches SEO, Google Ads, Social Media Marketing, and YouTube growth strategies with live campaign execution.",
  },
];

const kukatpally = () => {
  const branchData = {
    Branch: 'Kukatpally', title: "Best Software Training Institute in Kukatpally", Rating: "5.0",
    Reviews: "1226 Reviews",
    about: "Kukatpally - “The Epicenter of Innovation” - Now features Teks Academy, the leading the top software training institute. Kukatpally, known for its thriving tech community, is a popular destination for aspiring IT professionals. It has gained a reputation as a vital tech corridor in city. With the rise of the IT Sector, automobile and other production and manufacturing industries to the region and nearby areas like Balanagar, Jeedimetla, Kukatpally has become a magnet for students seeking to master programming languages and other cutting-edge skills in advanced Courses Python, Java, AWS &DevOps, Salesforce, AutoCAD, BIM and Revit etc.,"
  }
  const courselist = [
    { id: 1, vectorimg: python, course: 'Full Stack Python', course_content: 'This full-stack Python course in Kukatpally covers Python fundamentals, database management, and client-side technologies. It also includes web frameworks like Django and Flask. Teks Academy is the top Python coaching center in Kukatpally.',coursetime:"New Batch Starts On",
cousedate:'Date :11/02/2026', branch:" Kukatpally",courselink: '/courses/best-full-stack-python-development-course-training-institute' },
    { id: 2, vectorimg: fullstack, course: 'Full Stack Java', course_content: 'This intensive Java training in Kukatpally covers full-stack development, equipping you with skills in Spring, Hibernate, Angular, React, and more. It’s one of the top Java institutes in Kukatpally for graduates and professionals looking to enhance their skills.' , coursetime:"New Batch Starts On",
cousedate:'Date :11/02/2026', branch:" Kukatpally",courselink: '/courses/best-full-stack-java-development-course-training-institute' },
    { id: 3,vectorimg: data_science, course: 'Data Science', course_content: 'Teks Academy offers the top Data Science course in Kukatpally, covering Python, Machine Learning, and Data Analytics. Guided by expert trainers with industry knowledge, it includes globally recognized certification to boost your profile.',coursetime:"New Batch Starts On",
cousedate:'Date :11/02/2026', branch:" Kukatpally",courselink: '/courses/best-data-science-course-training-institute'},
    { id: 4, vectorimg: aws_dev, course: 'AWS & DevOps', course_content: 'This program equips you with the skills to deploy, manage, and scale applications on the AWS platform. The best AWS DevOps Course in Kukatpally provides Opportunity of experiential Learn from industry experts and CI/CD pipelines and infrastructure.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:" Kukatpally",courselink: '/courses/best-awsplusdevops-course-training-institute'},
    { id: 5,vectorimg: digital_Marketing, course: 'Digital Marketing', course_content: 'Teks Academy offers the best Digital Marketing course in Hyderabad at Kukatpally. This advanced training covers SEO, SMM, Google Ads, and content marketing, with flexible online trainings to help you upskill at your convenience from anywhere.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:" Kukatpally",courselink: '/courses/best-digital-marketing-course-training-institute'  },
    { id: 6, vectorimg: software_tools, course: 'Testing Tools', course_content: 'Teks Academy offers the best Testing Tools course in Hyderabad at Kukatpally. This advanced training covers manual testing, Selenium, and automation frameworks, with mock interviews and 100% placement assistance to prepare you for top QA roles.',coursetime:"New Batch Starts On ",
cousedate:'Date :10/02/2026', branch:" Kukatpally",courselink: '/courses/best-testingtools-course-training-institute' },
    { id: 7, vectorimg: data_analytics, course: 'Data Analytics', course_content: 'The best Data Analyst course in Kukatpally, Hyderabad covers data visualization, statistical analysis, and data mining using industry-leading tools. Teks Academy’s course is designed to make you job-ready with hands-on training and expert guidance.',coursetime:"New Batch Starts On ",
cousedate:'Date :10/02/2026', branch:" Kukatpally",courselink: '/courses/best-data-analytics-course-training-institute' },
    // { id: 8, vectorimg: data_analytics, course: 'Generative AI', course_content: 'Master GenAI tools like ChatGPT, DALL · E & NLP. Learn prompt engineering and AI content creation with hands - on projects and expert mentoring at Teks Academy.', courselink: '' }, 
 ]


 const kukatpallygallery =  [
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
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Teks Academy",
  "image": "https://teksacademy.com/_next/image?url=https%3A%2F%2Fteksacademynewwebsite.s3.ap-south-1.amazonaws.com%2Fassets%2Fimg%2Fcontactusimg%2FHitec%20City%201.webp&w=1080&q=75",
  "@id": "",
  "url": "https://teksacademy.com/branch/best-software-training-institute-kukatpally",
  "telephone": "+ 91 8688408352",
  "priceRange": "30000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2-22-293, Maruti Complex, Plot No 1, near KPHB Metro, Bhagya Nagar Colony, Kukatpally",
    "addressLocality": "Kukatpally",
    "postalCode": "500085",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 17.4937761,
    "longitude": 78.4017033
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
            <li><CourseDetails courselist={courselist}/></li>
            {/* <li><Iitguwathi /></li> */}
            <li><Excel /></li>
            <li><AboutTeks /></li>
            <li><Nutshell courseData={false}/></li>
            <li><Successstories /></li>
            <li><Awards /></li>
            <li><Gallery galleryData={kukatpallygallery} /></li>
           
            <li><FeaturedIn /></li>
             {/* <li><Blog /></li> */}
             <li>
              <div className="main_container ">
                <div className="flex justify-center items-center w-full">
                  <div className="mt-6 relative flex flex-col items-center">
                    <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                      <span className="text-[#2A619D]">Explore&nbsp;</span>
                      <span>Kukatpally Branch</span>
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
                    Want to kickstart your IT career? Looking for the best training place in Hyderabad? Then why 
                    late step into Teks Academy – the advanced IT training institute in Kukatpally, trusted by thousands of students and professionals. Kukatpally is one of Hyderabad’s busiest tech and student hubs, making it the perfect choice for you to begin your software journey. As an top software training institute, we offers career-focused top IT and Non-IT 
                    courses like Full Stack Java, Python, Digital Marketing, BIM, SAP FICO, and many.   
                    </div>
                    <div className="3xl:leading-9 font-light text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    What sets us apart? Industry-expert trainers, updated course modules, projects, and full 100% placement assistance – all under
                     one roof. We focus on practical learning that’s easy to understand, if you are a beginner. Whether you are a fresher or looking 
                     for a job switch,
                     we make you a skilled person and make you grab the opportunities. Join us and make your IT dream a reality. 
                    </div>
                  </div>

                  <div className="h-[450px] w-full lg:w-1/2 px-5 p-3">
                    {/* <div className="hidden md:block w-1/2  md:w-1/2 h-[400px] md:h-[400px] rounded-lg"> */}
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4721.908272821896!2d78.4012557!3d17.4944575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91802ebeb387%3A0xe322de8aff258514!2sTeks%20Academy!5e1!3m2!1sen!2sin!4v1746620082168!5m2!1sen!2sin"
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
            <Accordion data={kukatpallyFaqs} />
          </ul>
        </section>
      </div>
    </>
  )
}
export default kukatpally