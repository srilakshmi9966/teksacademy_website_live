
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Partners from "./components/Partners";
import Successstories from "./components/Successstories";
import Hiringcompanies from "./components/Hiringcompanies";
import Workingprofessional from './components/Workingprofessional';
import PopularCourses from './components/PopularCourses';
import Iitguwathi from "./components/Iitguwathi";
import Excel from "./components/Excel";
import Nutshell from "./components/Nutshell";
import Coursepagebanner from "./components/Coursepagebanner";
import Partnershiptabs from "./components/Partnershiptabs";
import Tshirtsection from "./components/Tshirtsection";
import Coursefee from "./components/Coursefee";
import Accordian from "./components/Accordian";
import Footer from "./components/Footer";
import Blog from "./components/Blog";
import AboutTeks from "./components/AboutTeks";
import Awards from "./components/Awards"
import Gallery from "./components/Gallery";
import FeaturedIn from "./components/FeaturedIn";
import MostSearchedTerms from "./components/MostSearchedTerms";
import { CourseDetails } from "./components/CourseDetails";
import Contactus from "./discover/contact-us/page";
import Whatsappp from "../app/components/Whatsappp";
import PopupForm from "./components/PopupForm";
// import Head from 'next/head';
import FinanceApp from "./components/FinanceApp";
import Cards from "./components/Cards";
// import Head from "next/head";
export default function Home() {

  const homepagegallery = [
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
const mostSearched = [
    { name: "Software courses in Secunderabad", href: "/branch/best-software-training-institute-secunderabad" },
    { name: "Best Software training institute in dilsukhnagar", href: "/branch/best-software-training-institute-dilsukhnagar" },
    { name: "Top software courses training in Hitech City", href: "/branch/best-software-training-institute-hiteccity" },
    { name: "Best software course training in Ameerpet", href: "/branch/best-software-training-institute-ameerpet" },
    { name: "Best data science course in kukatpally", href: "/branch/best-software-training-institute-kukatpally" },
    { name: "AutoCAD course in Mehdipatnam", href: "/branch/best-software-training-institute-mehdipatnam" },
    { name: "Best software training institute in Bangalore", href: "/branch/best-software-training-institute-bangalore" },
     { name: "Best digital markeitng course in Hyderabad", href: "courses/best-digital-marketing-course-training-institute" },
    { name: "Data Science course training in Visakhapatnam", href: "/branch/best-software-training-institute-visakhapatnam" },
    { name: "Best python course in Visakhapatnam", href: "/courses/best-full-stack-python-development-course-training-institute" },
    { name: "Best java course in Bangalore", href: "/courses/best-full-stack-java-development-course-training-institute" },
    { name: "Data Science course in marathahalli", href: "/courses/best-data-science-course-training-institute" },
    { name: "Best software training institute in Hyderabad", href: "/" },
    { name: "Best Digital Marketing Course in vizag", href: "/branch/best-software-training-institute-visakhapatnam" },
    { name: "Data science course in Hyderabad", href: "/courses/best-data-science-course-training-institute" },
    { name: "Java Course Training in Hyderabad", href: "/courses/best-full-stack-java-development-course-training-institute" },
    { name: "Python Course in Hyderabad", href: "/courses/best-full-stack-python-development-course-training-institute" },

  ];
  return (
    <>
    {/* Added for woff2 images removal  */}
  <link
    rel="preload"
    href="/_next/static/media/627d916fd739a539-s.woff2"
    as="font"
    type="font/woff2"
    crossOrigin="anonymous"
  />

      
      <section className="section ">
        <ul>
          
          <li><Banner /></li>
          <li><Partners /></li>
          {/* <li><Cards /></li> */}
          <li><Successstories /></li>
          <Hiringcompanies courseData={false}/>
          <li><Workingprofessional  /></li>
          <li><PopularCourses /></li>
          {/* <li><Iitguwathi /></li> */}
          <li><Excel /></li>
          <li><Nutshell courseData={false} /></li>
          <li><AboutTeks /></li>
          <li><FinanceApp/></li>
          <li><Awards /></li>
          <li><Gallery galleryData={homepagegallery} /></li>
          {/* <li><Blog /></li> */}
          {/* <CourseDetails/> */}
          <li><FeaturedIn /></li>
        
          <li><MostSearchedTerms course="mostSearched" terms={mostSearched} /></li>
          {/* <Coursepagebanner/>
      <Partnershiptabs/>
      <Tshirtsection/>
      <Coursefee/>
      <Accordian/> */}
          {/* <Contactus/> */}
          {/* <Whatsappp/> */}
          <PopupForm/>
        </ul>
      </section>
    </>
  );
}
