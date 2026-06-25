import Coursepagebanner from '../../components/Coursepagebanner'
import Partners from "@/app/components/Partners";
import Hiringcompanies from '@/app/components/Hiringcompanies';
import MostSearchedTerms from '@/app/components/MostSearchedTerms';
import Nutshell from '@/app/components/Nutshell';
import Accordian from '@/app/components/Accordian';
import Partnershiptabs from '@/app/components/Partnershiptabs';
import Workingprofessinal from '@/app/components/Workingprofessional';
import Successstories from '@/app/components/Successstories';
import Tshirtsection from '@/app/components/Tshirtsection';
import Excel from '@/app/components/Excel';
import { title } from 'process';
import Coursefee from '@/app/components/Coursefee';
import Link from "next/link";
import Head from 'next/head';
import { TiStar } from 'react-icons/ti';

const courseData = {
  Rating: "4.7",
  Reviews: "1362 Reviews",
  coursename: "Generative-AI",
  Development_Course: "Generative AI Training in Hyderabad",
  Course_list: ["Learn to build AI models using GPT and Stable Diffusion  ", 
    "Use tools like ChatGPT API, Runway ML, and more  ", 
    "Create text, images, music, and videos using AI tools  ",
    "Master prompt engineering and fine-tuning techniques ", 
    "Explore ethical AI and responsible AI development ",
    "Work on real-world projects like AI chatbots "
  ]
}
export const metadata = {
  title: "Generative AI Training in Hyderabad | Learn GenAI Skills",
  description: "Start your Generative AI training in Hyderabad and learn LLMs, GenAI tools, and real-time project skills with expert guidance. Build confidence and get job ready."
}
const generativeAIFaqs = [
  {
    title: "What is Generative AI?",
    content: "Generative AI uses machine learning to create new content, such as text, images, and music."
  },
  {
    title: "What will I learn in this course?",
    content: "You will learn how to build models that generate content, like text generation, image generation, and deep learning techniques."
  },
  {
    title: "Do I need programming skills to take this course?",
    content: "Basic knowledge of Python is recommended but not mandatory."
  },
  {
    title: "What is the career scope for Generative AI professionals?",
    content: "You can work in roles like AI Engineer, Data Scientist, or Researcher in fields like AI, tech, and entertainment."
  },
  {
    title: "What are the applications of Generative AI?",
    content: "Generative AI is used in art, content creation, drug discovery, and even game development."
  },
  {
    title: "How long is the course?",
    content: "The course duration is typically 2-3 months."
  },
  {
    title: "Is this course suitable for beginners?",
    content: "Yes, this course is designed to introduce beginners to AI concepts and tools."
  },
  {
    title: "What tools will I use during the course?",
    content: "You will work with tools like TensorFlow, PyTorch, and GPT-based models."
  },
  {
    title: "Will I get practical experience in the course?",
    content: "Yes, the course includes hands-on projects to practice Generative AI techniques."
  },
  {
    title: "What certification will I get after completing the course?",
    content: "You will receive a certification upon completing the course successfully."
  },
  {
    title: "Can I work from home with skills learned in this course?",
    content: "Yes, many Generative AI roles, especially in research and development, can be done remotely."
  },
  {
    title: "What industries use Generative AI?",
    content: "Industries like entertainment, healthcare, and technology are increasingly using Generative AI."
  },
  {
    title: "Is there a demand for Generative AI professionals?",
    content: "Yes, the demand for AI professionals, particularly in generative models, is rapidly growing."
  },
  {
    title: "Do I need prior AI knowledge for this course?",
    content: "Basic knowledge of AI concepts and Python is helpful but not necessary."
  },
  {
    title: "What is the fee for the Generative AI course?",
    content: "Please contact Teks Academy for more details on the fee structure."
  }
];
const generativeAiMostSearched = [
  "Best Generative AI course in Hyderabad",
  "Generative AI certification course",
  "Generative AI online course",
  "Generative AI course with real time projects",
  "Top Generative AI course in India",
  "Generative AI course with placement assistance",
  "Generative AI and Prompt Engineering course",
  "Generative AI course for beginners",
  "Hands-on training in Generative AI",
  "Best institute for Generative AI course",
  "Generative AI using Python and Transformers"
];
const contactus=[
  {"contnent":"Ameerpet is famous for IT training and Teks Academy stands out as the best software training institute in Ameerpet. Our advanced IT trainings offers you top IT courses such as Digital Marketing, Full Stack Java, Python, AWS & DevOps, and Data Science. This branch is ideal for students because it’s surrounded by tech-focused people, great transport, and endless learning opportunities."}

]
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Generative AI Training in Hyderabad",
  description:
    "Start your Generative AI training in Hyderabad and learn LLMs, GenAI tools, and real-time project skills with expert guidance. Build confidence and get job ready.",
  url: "https://teksacademy.com/courses/best-generative-ai-course-training-institute",

  provider: {
    "@type": "Organization",
    name: "Teks Academy",
    url: "https://teksacademy.com",
    logo:
      "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy_14years.webp",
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
        addressLocality: "Hyderabad, Vizag, Bangalore",
        addressRegion: "Telangana, Andhra Pradesh, Karnataka",
        addressCountry: "IN",
      },
    },
  },

  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "1362",
  },

  review: [
    {
      "@type": "Review",
      reviewBody:
        "The support system here was absolutely amazing, from fast doubt resolution to complete project guidance. The Teks Academy team ensured I stayed confident, motivated, and focused throughout the journey.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Sri Vasthav",
      },
    },
    {
      "@type": "Review",
      reviewBody:
        "The industry examples and practical case studies were eye-opening. They connected classroom learning with real-world innovations, showing how AI solves modern business challenges effectively and creatively.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Pralay",
      },
    },
    {
      "@type": "Review",
      reviewBody:
        "The trainers simplified even the toughest topics like NLP and GANs. Their teaching style, live demos, and step-by-step explanations made learning AI concepts fun, clear, and extremely effective.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: "Vindu",
      },
    },
  ],
};


export default function GenerativeAi  ()  {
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
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
    <div>
      <div>
     <Coursepagebanner courseData={courseData} />
      <Partners />
      </div>
    </div>
    <section className='section'>
            <ul>
              {/* <li><Partnershiptabs /></li>
              <li><Tshirtsection /></li> */}
              <li>
                <div className="flex flex-col py-7  lg:gap-3  p-1 main_container mx-auto ">
                  <div>
                <h2 className="xs:text-[1rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-left lg:text-center">
                  Learn the Future of Intelligence – Generative AI is Here!<br/>Get Certified from the Best Generative AI Training Institute!</h2>
                  </div>
                  <div className="flex space-y-6">
                    <div className="text-left text-xl ">
                  <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    Curious about how machines create content like images, text, or even music? That's the power of Generative AI - the most revolutionary technology of our times. The shift from ChatGPT to AI art generators heralds a whole new wave of intelligent systems that can generate their own data. If you decide to ride this exciting AI evolution, now is the best time to enroll for the Generative AI course in Hyderabad.

Teks Academy offers one of the best Generative AI training institutes in Hyderabad, where you’ll gain practical knowledge, hands-on experience, and globally relevant skills. Learn how to build and deploy Generative AI models that can simulate human creativity and solve complex industry problems. With expert guidance and a recognized certification, this course is your gateway to high-paying AI careers</div>
            
                    </div>
                  </div>
                  <div className="w-full flex justify-start mt-3 lg:pl-8 2xl:pl-0">
                  <Link href={`/forms/request-call-back${courseData===false?'':`?course=${encodeURIComponent(courseData.coursename)}`}`}>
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
              </li>
              <li><Excel /></li>
              <li><Nutshell courseData={courseData}/></li>
              <li>
                  {/* paragraph 2 */}
                  <div className="flex flex-col py-7 lg:gap-4 p-1 main_container mx-auto ">
                    <div>
                <h2 className="xs:text-[1rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-left lg:text-center">
                    Upskill Anytime with Generative AI Online Training</h2>
                     
                    </div>
                  <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    Want to master Generative AI without compromising your routine? Our Generative AI online course is perfect for working professionals, students, and tech enthusiasts. You’ll learn from industry experts through interactive sessions, real-world use cases, and advanced tools in AI.</div >
    
                      <div className="text-left lg:text-xl  xs:pl-2 3xl:leading-9 font-medium sm:px-4 md:px-6 lg:px-0 xs:text-[1rem] xl:text-xl 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                      Explore powerful topics like:</div>
                   <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]"><TiStar className="text-md  text-[#FE543D] mr-2  " />Introduction to Generative AI</span>
                   <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]"><TiStar className="text-md text-[#FE543D] mr-2" />Deep Learning Foundations</span>
                   <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]"><TiStar className="text-md text-[#FE543D] mr-2" />Transformers and Attention Models</span>
                   <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]"><TiStar className="text-md text-[#FE543D] mr-2" />Natural Language Generation (NLG)</span>
                   <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]"><TiStar className="text-md text-[#FE543D] mr-2" />Image Generation with GANs</span>
                   <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]"><TiStar className="text-md text-[#FE543D] mr-2" />Prompt Engineering</span>
                   <span className="flex flex-row items-center xs:pl-4 font-normal sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]"><TiStar className="text-md text-[#FE543D] mr-2" />Fine-tuning Large Language Models (LLMs)</span>

                  <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                   Whether you want to become an AI Engineer, ML Developer, or Research Scientist, this course gives you the right start in the ever-growing world of AI.
                    </div>
                    <div className="w-full flex justify-start mt-3 lg:pl-8 2xl:pl-0">
                    <Link href="/discover/contact-us">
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
              <li><Workingprofessinal courseData={courseData} /></li>
              <li><Hiringcompanies courseData={courseData}/></li>
              <li>
                  {/* paragraph 3 */}
                  <div className="flex flex-col py-7 lg:gap-4 p-1 main_container mx-auto ">
                    <div>
                <h2 className="xs:text-[1rem] md:text-[1.2rem] lg:text-[1.8rem] 3xl:leading-tight xl:text-[2rem] 2xl:text-[2rem]  3xl:text-[2.5rem] font-medium text-left lg:text-center">
                      Why Choose Teks Academy for Generative AI Training?</h2>
                     
                    </div>
                  <div className="text-justify xs:p-2 xs:justify-start 3xl:leading-9 font-light sm:px-4 md:px-6 lg:px-0 text-[0.8rem] xl:text-lg lg:text-md 2xl:text-[1.2rem] 3xl:text-[1.5rem]">
                    Looking for a Generative AI course with placement assistance? Teks Academy ensures you're not just learning the tools—you’re learning how to use them like a pro. With real-time projects, live mentorship, and career support, we make sure you graduate with confidence.

Our expert-designed curriculum blends theory with practical application, so you can build your own generative models and AI-based apps. You’ll also benefit from resume support, mock interviews, and portfolio building. Whether you’re upskilling or starting from scratch, Teks Academy is your top choice for a Generative AI course in Hyderabad.

Enroll today and master the technology that’s shaping the world – only at the best Generative AI training institute in Hyderabad.</div >
    
                     
                    <div className="mt-3 mb-3 flex justify-start text-center xs:pl-2 md:pl-6 lg:pl-0">
                    <Link href={`/forms/syllabus?course=${encodeURIComponent(courseData.coursename || '')}`}>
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
              <li><Successstories /></li>
              <li><Coursefee courseName={courseData.coursename} cardSection={false}/></li>
              <li><Accordian data={generativeAIFaqs} /></li>
              <li><MostSearchedTerms course="best-salesforce-admin-development-course-training-institute" terms={generativeAiMostSearched} /></li>
            </ul>
          </section>
    </>
  )
}

