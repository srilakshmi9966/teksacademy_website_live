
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
const software_tools = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/software_tools.webp";
const revit = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/revit.webp';
const digital_Marketing = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/digital_Marketing.webp";
const aws_dev = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp';
const idea = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/idea.webp';
export const metadata = {
  title: "Best Software Training Institute in Hitec City",
  description: "Learn in-demand tech skills at Teks Academy Hitec City. Industry experts & job placements."
};

const Hitechgallery = [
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


 const hitecCityFaqs = [
  {
    title: "Which is the best software training institute in Hitec City for IT courses?",
    content:
      "Teks Academy is widely recognized as the best software training institute in Hitec City, Hyderabad. It offers advanced IT programs like Full Stack Python, Full Stack Java, Data Science, Digital Marketing, and AWS & DevOps. Each course includes hands-on training, live projects, and direct placement support designed to help students build a successful tech career.",
  },
  {
    title: "Why do most students prefer learning at Teks Academy Hitec City?",
    content:
      "Located in Hyderabad’s IT hub, Teks Academy Hitec City provides real-time exposure through nearby tech company projects. Students benefit from interactive coding sessions, personalized mentorship, and soft skill training that improves interview performance — making it the most preferred software training institute near Hitec City Metro.",
  },
  {
    title: "What are the trending IT courses in Hitec City with high job demand?",
    content:
      "The most in-demand IT courses include Full Stack Development, Data Science with AI, AWS & DevOps Cloud Computing, and Digital Marketing with SEO & Google Ads. These courses align with real-world job roles such as Web Developer, Data Analyst, Cloud Engineer, and Performance Marketer.",
  },
  {
    title: "How much are the software course fees in Hitec City?",
    content:
      "At Teks Academy Hitec City, course fees range from ₹35,000–₹60,000, depending on duration and specialization. For instance, the Full Stack Python course fee starts around ₹45,000, while Data Science and AWS & DevOps may go slightly higher due to advanced lab practice.",
  },
  {
    title: "What makes the Full Stack Python course in Hitec City special?",
    content:
      "The Full Stack Python Training in Hitec City at Teks Academy covers front-end (HTML, CSS, JavaScript, ReactJS) and back-end (Python, Django, REST API) development. Students build dynamic web applications and deploy them on cloud platforms — ensuring complete real-time project exposure.",
  },
  {
    title: "Which is the best place to learn Full Stack Java in Hitec City?",
    content:
      "Teks Academy offers a job-ready Full Stack Java course in Hitec City that covers Core Java, JDBC, Spring Boot, ReactJS, and database management. The training prepares students for roles like Java Developer, Software Engineer, and Application Programmer in reputed IT firms.",
  },
  {
    title: "Is there a good Data Science training institute in Hitec City with placement?",
    content:
      "Yes. Teks Academy’s Data Science course in Hitec City focuses on Python, Machine Learning, Power BI, and AI model building. The placement team connects students with top MNCs for data analyst and ML engineer roles.",
  },
  {
    title: "What does the Digital Marketing course in Hitec City include?",
    content:
      "The Digital Marketing training at Teks Academy Hitec City covers SEO, Google Ads, Social Media Marketing, Analytics, and Content Strategy. Students manage live ad campaigns and learn to rank websites on Google’s first page — ideal for marketing enthusiasts.",
  },
  {
    title: "Which is the best AWS & DevOps training institute near Hitec City?",
    content:
      "Teks Academy’s AWS & DevOps training in Hitec City teaches cloud infrastructure management, Docker, Jenkins, Kubernetes, and CI/CD pipelines. This hands-on program prepares students for global certifications and DevOps Engineer roles.",
  },
  {
    title: "How does Teks Academy Hitec City support placements?",
    content:
      "The institute provides 100% placement assistance through mock interviews, resume-building sessions, and recruiter connections. Many graduates secure jobs in companies around Madhapur, Kondapur, and Gachibowli.",
  },
];

const courselist = [
  { id: 1, vectorimg: python, course: 'Full Stack Python', course_content: 'This advanced Python full stack developer course in Hitec City covers Python fundamentals, web frameworks like Django and Flask, database management, and client-side technologies. It is among the most advanced IT courses chosen in 2025.',coursetime:"New Batch Starts On",
cousedate:'Date :11/02/2026', branch:" Hitec City",courselink: '/courses/best-full-stack-python-development-course-training-institute' },
  { id: 2, vectorimg: fullstack, course: 'Full Stack Java', course_content: 'This intensive Java full stack developer course in Hitec City covers both front-end and back-end development, equipping you with advanced skills in Java. Our best trainers are always at the forefront to provide you Java online training in Ameerpet.',coursetime:"New Batch Starts On",
cousedate:'Date :11/02/2026', branch:" Hitec City",courselink: '/courses/best-full-stack-java-development-course-training-institute' },
  { id: 3,vectorimg: data_science, course: 'Data Science', course_content: 'Teks Academy offers the top Data Science course in Hitec city, Hyderabad. This course covers Python, Machine Learning, and Data Analytics, guided by expert trainers with industry knowledge and includes globally recognized certification to boost your profile. ',coursetime:"New Batch Starts On",
cousedate:'Date :11/02/2026', branch:" Hitec City",courselink: '/courses/best-data-science-course-training-institute'},
  { id: 4, vectorimg: aws_dev, course: 'AWS & DevOps', course_content: 'This program equips you with the skills to deploy, manage and scale applications on the AWS platform. The AWS training in Hitec city provides an opportunity for experiential learning from industry experts and CI/CD pipelines and infrastructure.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:" Hitec City",courselink: '/courses/best-awsplusdevops-course-training-institute'},
  { id: 5,vectorimg: digital_Marketing, course: 'Digital Marketing', course_content: 'The comprehensive digital marketing course in Hitec covers SEO, social media, content marketing, email campaigns, and more. Teks Academy’s top digital marketing course also includes real-time ad campaigns, mock interviews,  job readiness training.',coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:" Hitec City",courselink: '/courses/best-digital-marketing-course-training-institute'  },
  { id: 6, vectorimg: software_tools, course: 'Testing Tools', course_content: 'Teks Academy offers the best Testing Tools course in Hyderabad at Hitec City. This training covers manual testing, Selenium, and automation frameworks, with mock interviews and placement assistance to prepare you for top QA roles.',coursetime:"New Batch Starts On ",
cousedate:'Date :10/02/2026', branch:" Hitec City",courselink: '/courses/best-testingtools-course-training-institute' },
  { id: 7, vectorimg: data_analytics, course: 'Data Analytics', course_content: 'Learn from Teks Academy, the best Data Analytics institute in Hitec City, offering advanced concepts in data analytics. This course covers Power BI, Excel BI, SQL, and online training with real-time case studies to boost data-driven decision-making skills.',coursetime:"New Batch Starts On ",
cousedate:'Date :10/02/2026', branch:" Hitec City",courselink: '/courses/best-data-analytics-course-training-institute' },
  // { id: 8, vectorimg: revit, course: 'Generative AI', course_content:'Master GenAI tools like ChatGPT, DALL · E & NLP. Learn prompt engineering and AI content creation with hands - on projects and expert mentoring at Teks Academy.', courselink: '' }, 
]
const hiteccity = () => {
  const branchData = { Branch: 'Hitec City',  Rating: "5.0",
    Reviews: "3326 Reviews",title: "Best Software Training Institute in Hitec City ", about: "Hitec City - “The Cyber Hub of Hyderabad, Telangana” - is now home to Teks Academy, the best software training institute in Hitec City. Hitec City, known for its advanced infrastructure and bustling IT industry, has earned its reputation as Information Technology Hub. The location is of great interest due to its easy access to major IT companies and business parks. With the IT expansion, Hitec City has become a magnet for tech enthusiasts and professionals looking for advanced technical courses and cutting-edge skills required in the modern IT Industry. Teks Academy's presence in Hitec City ensures that students have access to top-notch training and can stay ahead in the competitive tech world." }
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Teks Academy",
  image: "https://teksacademy.com/_next/image?url=https%3A%2F%2Fteksacademynewwebsite.s3.ap-south-1.amazonaws.com%2Fassets%2Fimg%2Fcontactusimg%2FHitec%20City%201.webp&w=1080&q=75",
  "@id": "",
  url: "https://teksacademy.com/branch/best-software-training-institute-hiteccity",
  telephone: "+91 6305459989",
  priceRange: "30000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 30, 3rd Floor, Cyber Heights, H. No: 1, 99/64/30, Rohini Layout Rd, Madhapur",
    addressLocality: "Madhapur",
    postalCode: "500018",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 17.4510735,
    longitude: 78.38199449999999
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
  sameAs: "https://www.instagram.com/teks_academy/"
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
            <li><Gallery galleryData={Hitechgallery}/></li>
            {/* <li><Blog /></li> */}
            
            <li><FeaturedIn /></li>

            <li>
              <div className="main_container ">
            <div className="flex justify-center items-center w-full">
              <div className="mt-6 relative flex flex-col items-center">
                <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                  <span className="text-[#2A619D]">Explore&nbsp;</span>
                  <span>Hitec City Branch</span>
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
                    Looking to build a successful IT career in 2025? Teks Academy, India’s No. 1 software training institute in Hitec City, is the perfect place to start your tech career. Hitec City is represented as Hyderabad’s top IT hub. Here our branch gives students direct access to a thriving tech environment filled with career opportunities. Famous for its tech parks and MNCs, Hitec City is the go-to spot for anyone seriously looking for IT training. 
                    </div>
                    <div className="3xl:leading-9 font-light text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    At Teks Academy, we offer 30+ advanced IT courses which include Digital Marketing, Full Stack Java, Full Stack Python, and more. What makes us stand out? We have expert trainers, an industry-based curriculum, and weekly assessments to keep your progress on track. As a student or a working professional, our advanced IT training helps you learn with ease and confidence. Join Teks Academy, where your career transformation begins right here in Hitec City.
                    </div>
                  </div>
     
              <div className="h-[450px] w-full lg:w-1/2 px-5 p-3">
              {/* <div className="hidden md:block w-1/2  md:w-1/2 h-[400px] md:h-[400px] rounded-lg"> */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4723.033857792749!2d78.38199449999999!3d17.451073500000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93b40eed7595%3A0x30330650437ad205!2sTeks%20Academy!5e1!3m2!1sen!2sin!4v1746619932584!5m2!1sen!2sin"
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
             <Accordion data={hitecCityFaqs} />
          </ul>
        </section>
      </div>
    </>
  )
}
export default hiteccity