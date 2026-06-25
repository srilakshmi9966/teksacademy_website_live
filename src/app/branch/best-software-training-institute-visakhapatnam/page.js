
import AboutTeks from "@/app/components/AboutTeks";
import Awards from "@/app/components/Awards";
import Blog from "@/app/components/Blog";
import Branchname from "@/app/components/Branchname";
import CourseDetails from "@/app/components/CourseDetails";
import Excel from "@/app/components/Excel";
import FeaturedIn from "@/app/components/FeaturedIn";
import Gallery from "@/app/components/Gallery";
import Iitguwathi from "@/app/components/Iitguwathi";
import Nutshell from "@/app/components/Nutshell";
import Successstories from "@/app/components/Successstories";
import Accordian from '@/app/components/Accordian'
const python =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/python.webp";
const fullstack =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/fullstack.webp";
const data_science =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/data_science.webp";
const BIM =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/BIM.webp";
const auto_cad =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/auto_cad.webp";
const medical_coding =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/medical_coding.webp";
const software_tools =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/software_tools.webp";
const salesforce =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/salesforce.webp";
const aws_dev =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/aws_dev.webp";
const digital_Marketing =
  "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/interview_question/digital_Marketing.webp";
export    const metadata = {
  title: "Best Software Training Institute in Vizag",
  description:
    "Learn from the best in Vizag. Teks Academy’s IT courses with 100% placement assistance",
};

const vizaggallery =  [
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
const visakhapatnam = () => {
  const branchData = {
    Branch: " Visakhapatnam ",
    title: "Best Software Training Institute in  Visakhapatnam ", Rating: "5.0",
    Reviews: "1006 Reviews",
    about:
      "Teks Academy, the best software training institute in Visakhapatnam, offers over a decade of excellence in delivering advanced, job-oriented software courses. Guided by our TEKS-Philosophy—Transfer the Experts' Knowledge to Students—we ensure industry-relevant training with expert faculty and modern teaching methods. Our state-of-the-art facilities and practical approach prepare students to thrive in today’s competitive IT field. Join our vibrant community of tech learners and professionals. Turn your passion into a profession with Teks Academy—the leader in software training in Visakhapatnam.",
  };
  const courselist = [
    {
      id: 1,
      vectorimg: python,
      course: "Full Stack Python",
      course_content:
      "This full-stack Python course in Visakhapatnam includes Python fundamentals, frameworks like Django and Flask, database management, and client-side technologies. Teks Academy is the top coaching center providing full stack training.",
     coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:"Visakhapatnam",courselink:
        "/courses/best-full-stack-python-development-course-training-institute",
    },
    {
      id: 2,
      vectorimg: fullstack,
      course: "Full Stack Java",
      course_content:
        "This intensive Java training in Visakhapatnam covers front-end and back-end development with Java, Spring, Hibernate, Angular, React, and more. Teks Academy’s program prepares graduates and professionals to become Java experts.",
     coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:"Visakhapatnam",courselink:
        "/courses/best-full-stack-java-development-course-training-institute",
    },
    {
      id: 3,
      vectorimg: data_science,
      course: "Data Science",
      course_content:
        "Data science course in Visakhapatnam equips you with essential skills in data analysis, machine learning, and statistical modeling. Teks Academy offers hands-on experience with real-world datasets to make you a data science expert with top training.",
     coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:"Visakhapatnam",courselink: "/courses/best-data-science-course-training-institute",
    },
    {
      id: 4,
      vectorimg: aws_dev,
      course: "AWS & DevOps",
      course_content:
        "This program equips  you with skills to deploy, manage, and scale applications on AWS Platform. The best AWS DevOps Course in Visakhapatnam offers experiential learning On industry experts, CI/CD pipelines, and infrastructure.",
     coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:"Visakhapatnam",courselink: "/courses/best-awsplusdevops-course-training-institute",
    },
    {
      id: 5,
      vectorimg: digital_Marketing,
      course: "Digital Marketing",
      course_content:
        "The comprehensive digital marketing course in Visakhapatnam covers SEO, social media, content marketing, email campaigns, and more. Teks Academy’s course includes real-time ad campaigns, mock interviews, and job readiness training.",
     coursetime:"New Batch Starts On ",
cousedate:'Date :11/02/2026', branch:"Visakhapatnam",courselink: "/courses/best-digital-marketing-course-training-institute",
    },
    {
      id: 6,
      vectorimg: BIM,
      course: "BIM",
      course_content:
        "Teks Academy offers the top BIM course in Hyderabad at a leading Visakhapatnam institute. Learn 3D modeling, project coordination, construction documentation with internships to gain experience and build your portfolio in AEC.",
     coursetime:"New Batch Starts On",
cousedate:'Date :10/02/2026', branch:"Visakhapatnam",courselink:
        "/courses/best-bim-building-information-modeling-course-training-institute",
    },
    {
      id: 7,
      vectorimg: medical_coding,
      course: "Medical Coding",
      course_content:
        "This course provides industry-ready skills and career prospects in healthcare through comprehensive training.eith The help of best medical coding course in Visakhapatnam helps students transition into professional roles.",
     coursetime:"New Batch Starts On",
cousedate:'Date :10/02/2026', branch:"Visakhapatnam",courselink: "/courses/best-medical-coding-course-training-institute",
    },
    {
      id: 8,
      vectorimg: auto_cad,
      course: "AutoCAD",
      course_content:
        "The AutoCAD training in Visakhapatnam is crafted to provide a  meticulously comprehensive understanding of computer-aided design. This AutoCAD course also guides you through 2D and 3D drafting, modeling, and rendering.",
     coursetime:"New Batch Starts On",
cousedate:'Date :10/02/2026', branch:"Visakhapatnam",courselink: "/courses/best-autocad-course-training-institute",
    },
  ];
  const vizagfaqs = [ 
  {
    title: "What makes Teks Academy the leading software training institute in Visakhapatnam?",
    content:
      "Teks Academy is recognized as the best software training institute in Visakhapatnam for its expert trainers, live projects, and 100% placement support, helping students build strong technical skills and confidence for successful IT careers in Vizag and beyond."
  },
  {
    title: "Why should students choose Visakhapatnam for IT and software training?",
    content:
      "Visakhapatnam is growing as a top IT hub with many software companies and institutes. Learning here offers students great career opportunities and access to the best software training institutes in Vizag."
  },
  {
    title: "What makes Teks Academy stand out among software training institutes in Vizag?",
    content:
      "Among software training institutes in Vizag, Teks Academy stands out with real-time learning, career-focused curriculum, and professional guidance. Students gain hands-on project experience and placement assistance for top software jobs in leading IT companies."
  },
  {
    title: "Does Teks Academy provide both online and offline training options in Vizag?",
    content:
      "Yes, Teks Academy offers both online and offline training in Vizag. Students can choose flexible learning modes for Python, Java, AWS, or Data Science courses with live interactive sessions and recorded materials."
  },
  {
    title: "What kind of placement support does Teks Academy offer in Vizag?",
    content:
      "Teks Academy provides software training and placement in Vizag with resume preparation, interview guidance, and job referrals. Many students are placed in reputed IT companies through its dedicated placement team."
  },
  {
    title: "How experienced are the trainers at Teks Academy Visakhapatnam?",
    content:
      "All trainers at Teks Academy have 8–12 years of IT industry experience. Their expertise ensures high-quality guidance, making it one of the best software training institutes in Visakhapatnam."
  },
  {
    title: "What is the duration of IT courses offered at Teks Academy Visakhapatnam?",
    content:
      "Courses at Teks Academy range from 3 to 6 months. As the best software training institute in Visakhapatnam, it ensures that every program includes practical sessions, projects, and placement support."
  },
  {
    title: "Do students receive certificates after completing their courses?",
    content:
      "Yes, students receive an industry-recognized course completion certificate from Teks Academy after successfully finishing their training. The certificate adds value to your resume and helps in securing better placement opportunities across top software companies in Vizag."
  },
  {
    title: "Can students from non-IT backgrounds join these software training programs?",
    content:
      "Yes, Teks Academy welcomes students from all backgrounds. The structured curriculum and practical approach make it easy for non-IT learners to start their careers in software development."
  },
  {
    title: "What salary can a fresher expect after completing a software course in Vizag?",
    content:
      "Freshers completing software training in Vizag can expect salaries between ₹3–6 LPA. With advanced skills and experience, they can grow quickly in the IT industry."
  }
];

 const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Teks Academy',
  image: 'https://teksacademy.com/_next/image?url=https%3A%2F%2Fteksacademynewwebsite.s3.ap-south-1.amazonaws.com%2Fassets%2Fimg%2Fcontactusimg%2FVizag.webp&w=1080&q=75',
  '@id': 'https://teksacademy.com/branch/best-software-training-institute-visakhapatnam',
  url: 'https://teksacademy.com/branch/best-software-training-institute-visakhapatnam',
  telephone: '+91-9133308352',
  priceRange: 'INR 30,000',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1st Ln, opp. Hotel Budhil Park, Opposite ANR Shopping Mall, Dwaraka Nagar',
    addressLocality: 'Visakhapatnam',
    addressRegion: 'Andhra Pradesh',
    postalCode: '530016',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 17.7258775,
    longitude: 83.3046106,
  },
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
              <Gallery galleryData={vizaggallery} />
            </li>
  
            <li>
              <FeaturedIn />
            </li>
            
            {/* <li><Blog /></li> */}
            <li>
              <div className="main_container ">
                <div className="flex justify-center items-center w-full">
                  <div className="mt-6 relative flex flex-col items-center">
                    <div className="font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
                      <span className="text-[#2A619D]">Explore&nbsp;</span>
                      <span>Visakhapatnam Branch</span>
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
                    Want to build a successful career in tech? Join Teks Academy, the top IT training institute in Visakhapatnam, and 
                    take your first step in building your tech career. Visakhapatnam is not just a beautiful coastal city but also a rising 
                    center for advanced software training with growing job opportunities. At our branch, we offer job-ready IT and non-IT courses 
                    like Full Stack Python, Full
                     Stack Java, AWS and DevOps, Data Science, Digital Marketing, BIM, SAP FICO, Multimedia, Medical Coding, Salesforce, and more.   
                    </div>
                    <div className="3xl:leading-9 font-light text-[0.8rem] xl:text-lg lg:text-md lg:leading-6 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    We provide 100% placement assistance, industry-recognized certifications, and both online and
                     offline classes to suit your schedule. Whether you are a student or a working professional, our expert trainers
                     and practical learning approach ensure you gain the right skills to land a good job. Let your career grow with us. 
                    </div>
                  </div>

                  <div className="h-[450px] w-full lg:w-1/2 px-5 p-3">
                    {/* <div className="hidden md:block w-1/2  md:w-1/2 h-[400px] md:h-[400px] rounded-lg"> */}
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4715.866408078687!2d83.3066934!3d17.7255742!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39434319a46cbf%3A0x3eed7aaf1e0e182b!2sTeks%20Academy!5e1!3m2!1sen!2sin!4v1746620327180!5m2!1sen!2sin"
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
            <Accordian data={vizagfaqs} />
          </ul>
        </section>
      </div>
    </>
  );
};
export default visakhapatnam;
