import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";
export const metadata = {
  title: "Digital Marketing Interview Questions and Expert Answers",
  description:
    "Explore the latest digital marketing interview questions and expert answers to prepare for jobs in SEO, SEM, SMM, and more.",
};
const interviewques = [
  {
    id: 1,
    question: ["1. What is Digital Marketing, and how does it differ from Traditional Marketing?"],
    answer: [
      "Digital Marketing uses online channels like search engines, social media, email, and websites to promote products and services.",
      "Unlike Traditional Marketing (TV, print, radio), it allows targeted, measurable, and interactive advertising.",
      "It provides real-time insights to optimize campaigns and improve ROI."
    ]
  },
  {
    id: 2,
    question: ["2. What are the key components of a successful Digital Marketing strategy?"],
    answer: [
      "SEO: Optimizing content to rank higher in search engines.",
      "PPC: Running paid ads on platforms like Google Ads and Facebook Ads.",
      "Content Marketing: Creating blogs, videos, and infographics to engage audiences.",
      "Social Media Marketing: Promoting brands on Instagram, LinkedIn, Twitter, etc.",
      "Email Marketing: Sending personalized emails to nurture and retain leads.",
      "Analytics & Conversion Optimization: Tracking performance using tools like Google Analytics and improving user experience."
    ]
  },
  {
    id: 3,
    question: ["3. What is SEO, and what are the main types?"],
    answer: [
      "SEO (Search Engine Optimization) improves a website’s visibility in unpaid search results.",
      "On-Page SEO: Optimizing content, meta tags, and internal linking.",
      "Off-Page SEO: Building backlinks and brand mentions.",
      "Technical SEO: Enhancing speed, mobile usability, and structured data.",
      "Local SEO: Optimizing for location-based searches (e.g., Google My Business)."
    ]
  },
  {
    id: 4,
    question: ["4. What is PPC, and how does it work?"],
    answer: [
      "PPC (Pay-Per-Click) is an ad model where businesses pay each time a user clicks on their ad.",
      "Google Ads is the most popular platform where ads appear on search results.",
      "Key success factors: Quality Score (ad relevance), Bidding Strategy (CPC, CPM, CPA), and Ad Targeting (location, demographics, etc.).",
      "PPC provides quick visibility and complements SEO."
    ]
  },
  {
    id: 5,
    question: ["5. What is Content Marketing, and why is it important?"],
    answer: [
      "Content Marketing is creating and distributing valuable content to attract and retain customers.",
      "Includes blogs, videos, podcasts, infographics, and ebooks.",
      "Benefits: Builds trust, boosts SEO, increases engagement and conversions.",
      "It supports lead nurturing across platforms like email and social media."
    ]
  },
  {
    id: 6,
    question: ["6. What is Social Media Marketing, and how can businesses use it effectively?"],
    answer: [
      "Social Media Marketing (SMM) promotes brands via platforms like Facebook, Instagram, LinkedIn, and TikTok.",
      "Used to increase brand awareness, engage customers, and drive traffic.",
      "Businesses use SMM for organic engagement and paid ads.",
      "Requires content planning, audience targeting, and platform-specific strategies."
    ]
  },
  {
    id: 7,
    question: ["7. What is Email Marketing, and how can it be optimized?"],
    answer: [
      "Email Marketing involves sending personalized emails to prospects and customers.",
      "Optimization tips: Segment your list, write compelling subject lines, personalize content, and include clear CTAs.",
      "Track performance with metrics like open rate, CTR, and conversions.",
      "Use automation (e.g., welcome emails, abandoned cart emails) for better engagement."
    ]
  },
  {
    id: 8,
    question: ["8. How do you measure the success of a Digital Marketing campaign?"],
    answer: [
      "Key performance indicators (KPIs) include:",
      "Website Traffic: Monitored via Google Analytics.",
      "Conversion Rate: % of users completing a goal (e.g., purchase).",
      "Click-Through Rate (CTR): % of users clicking an ad or link.",
      "Customer Acquisition Cost (CAC): Cost to acquire one customer.",
      "Return on Investment (ROI): Revenue generated vs. marketing spend."
    ]
  },
  {
    id: 9,
    question: ["9. What is Affiliate Marketing, and how does it work?"],
    answer: [
      "Affiliate Marketing rewards partners (affiliates) for generating sales or leads.",
      "Affiliates promote products using blogs, YouTube, social media, or email.",
      "Key components: Unique affiliate links, commission structures (CPS, CPC, CPL).",
      "Popular platforms: Amazon Associates, ShareASale, CJ Affiliate."
    ]
  },
  {
    id: 10,
    question: ["10. What is Remarketing, and why is it important?"],
    answer: [
      "Remarketing targets users who visited your site but didn’t convert.",
      "It uses cookies or pixels to show tailored ads on platforms like Google Display Network or Facebook.",
      "Benefits: Re-engages warm leads, improves conversion rates, and lowers CPA.",
      "Keeps your brand top-of-mind and boosts campaign ROI."
    ]
  },
  {
    id: 11,
    question: ["11. Why is digital marketing important?"],
    answer: ["Digital marketing is important because it helps businesses reach a global audience efficiently and cost-effectively."]
  },
  {
    id: 12,
    question: ["12. What is SEO?"],
    answer: ["SEO (Search Engine Optimization) is the process of improving website visibility on search engines organically."]
  },
  {
    id: 13,
    question: ["13. What is SEM?"],
    answer: ["SEM (Search Engine Marketing) involves paid advertising to appear in search engine results."]
  },
  {
    id: 14,
    question: ["14. What is PPC?"],
    answer: ["PPC (Pay-Per-Click) is a model where advertisers pay a fee each time their ad is clicked."]
  },
  {
    id: 15,
    question: ["15. What is on-page SEO?"],
    answer: ["On-page SEO refers to optimizing individual web pages for content, keywords, and HTML tags."]
  },
  {
    id: 16,
    question: ["16. What is off-page SEO?"],
    answer: ["Off-page SEO involves building backlinks and promoting content outside of the website."]
  },
  {
    id: 17,
    question: ["17. What is keyword research?"],
    answer: ["Keyword research is the process of finding search terms people use to find content online."]
  },
  {
    id: 18,
    question: ["18. What is a backlink?"],
    answer: ["A backlink is a link from another website pointing to your site, which boosts SEO authority."]
  },
  {
    id: 19,
    question: ["19. What is Google Ads?"],
    answer: ["Google Ads is a platform for creating and running pay-per-click ads on Google search and networks."]
  },
  {
    id: 20,
    question: ["20. What is Quality Score in Google Ads?"],
    answer: ["Quality Score is a rating by Google based on ad relevance, landing page experience, and CTR."]
  },
  {
    id: 21,
    question: ["21. What is CTR?"],
    answer: ["CTR (Click-Through Rate) is the ratio of users who click an ad to those who see it."]
  },
  {
    id: 22,
    question: ["22. What is CPC?"],
    answer: ["CPC (Cost-Per-Click) is the amount paid by an advertiser for each ad click."]
  },
  {
    id: 23,
    question: ["23. What is CPM?"],
    answer: ["CPM (Cost Per Mille) is the cost of 1,000 ad impressions."]
  },
  {
    id: 24,
    question: ["24. What is ROI in digital marketing?"],
    answer: ["ROI (Return on Investment) measures the profit generated from marketing compared to its cost."]
  },
  {
    id: 25,
    question: ["25. What is a landing page?"],
    answer: ["A landing page is a standalone page designed to capture leads or drive conversions."]
  },
  {
    id: 26,
    question: ["26. What is A/B testing?"],
    answer: ["A/B testing compares two versions of a webpage or ad to see which performs better."]
  },
  {
    id: 27,
    question: ["27. What is a conversion rate?"],
    answer: ["Conversion rate is the percentage of users who complete a desired action on a website."]
  },
  {
    id: 28,
    question: ["28. What is influencer marketing?"],
    answer: ["Influencer marketing uses popular individuals to promote products to their followers."]
  },
  {
    id: 29,
    question: ["29. What is Google Analytics?"],
    answer: ["Google Analytics is a tool that tracks and reports website traffic and user behavior."]
  },
  {
    id: 30,
    question: ["30. What is bounce rate?"],
    answer: ["Bounce rate is the percentage of users who leave a site after viewing only one page."]
  },

  {
    id: 31,
    question: ["31. What is mobile marketing?"],
    answer: ["Mobile marketing targets users on smartphones through SMS, apps, or mobile-friendly content."]
  },
  {
    id: 32,
    question: ["32. What is video marketing?"],
    answer: ["Video marketing uses video content to promote, explain, or showcase products or services."]
  },
  {
    id: 33,
    question: ["33. What is influencer outreach?"],
    answer: ["Influencer outreach is contacting influencers to promote a brand or campaign."]
  },
  {
    id: 34,
    question: ["34. What is native advertising?"],
    answer: ["Native advertising matches the form and function of the platform where it appears."]
  },
  {
    id: 35,
    question: ["35. What is programmatic advertising?"],
    answer: ["Programmatic advertising uses automated software to buy and place ads in real time."]
  },
  {
    id: 36,
    question: ["36. What is retargeting?"],
    answer: ["Retargeting displays ads to users who visited your website but didn’t convert."]
  },
  {
    id: 37,
    question: ["37. What is Google Tag Manager?"],
    answer: ["Google Tag Manager is a tool that allows you to manage and deploy tags on a website without coding."]
  },
  {
    id: 38,
    question: ["38. What is UTM in digital marketing?"],
    answer: ["UTM (Urchin Tracking Module) tags are used to track the performance of marketing campaigns."]
  },
  {
    id: 39,
    question: ["39. What is lead generation?"],
    answer: ["Lead generation is the process of attracting and converting strangers into potential customers."]
  },
  {
    id: 40,
    question: ["40. What are KPIs in digital marketing?"],
    answer: ["KPIs (Key Performance Indicators) are metrics used to evaluate the success of marketing efforts."]
  },
  {
    id: 41,
    question: ["41. Why is digital marketing important?"],
    answer: ["Digital marketing is important because it helps businesses reach a global audience efficiently and cost-effectively."]
  },
  {
    id: 42,
    question: ["42. What is SEO?"],
    answer: ["SEO (Search Engine Optimization) is the process of improving website visibility on search engines organically."]
  },
  {
    id: 43,
    question: ["43. What is SEM?"],
    answer: ["SEM (Search Engine Marketing) involves paid advertising to appear in search engine results."]
  },
  {
    id: 44,
    question: ["44. What is PPC?"],
    answer: ["PPC (Pay-Per-Click) is a model where advertisers pay a fee each time their ad is clicked."]
  },
  {
    id: 45,
    question: ["45. What is on-page SEO?"],
    answer: ["On-page SEO refers to optimizing individual web pages for content, keywords, and HTML tags."]
  },
  {
    id: 46,
    question: ["46. What is off-page SEO?"],
    answer: ["Off-page SEO involves building backlinks and promoting content outside of the website."]
  },
  {
    id: 47,
    question: ["47. What is keyword research?"],
    answer: ["Keyword research is the process of finding search terms people use to find content online."]
  },
  {
    id: 48,
    question: ["48. What is a backlink?"],
    answer: ["A backlink is a link from another website pointing to your site, which boosts SEO authority."]
  },
  {
    id: 49,
    question: ["49. What is Google Ads?"],
    answer: ["Google Ads is a platform for creating and running pay-per-click ads on Google search and networks."]
  },
  {
    id: 50,
    question: ["50. What is Quality Score in Google Ads?"],
    answer: ["Quality Score is a rating by Google based on ad relevance, landing page experience, and CTR."]
  }
];
export default function DigitalMarketing  ()  {
 
return (
        <div className="">
          <div className="flex px-6 lg:px-5 py-8 lg:pt-10">
            <div className="lg:w-[80%]">
              <div className="flex flex-col gap-y-4 lg:gap-y-4 xl:gap-y-5 ">
      {interviewques.map((item) => (
        <details
          key={item.id}
          className="group mb-2 border-t border-[#e0d8d3] rounded-xl shadow-md overflow-hidden main_container"
        >
          <summary className="w-full flex justify-between items-center py-3 px-4 text-sm lg:text-base xl:text-lg font-medium text-left bg-[#f2eae5] hover:bg-[#f2eae5] cursor-pointer transition-colors duration-300 ease-in-out">
            {item.question}
            <span className="text-2xl font-light group-open:hidden">
             <FaRegArrowAltCircleUp />
            </span>
            <span className="text-2xl font-light hidden group-open:inline">
              <FaRegArrowAltCircleDown  />
            </span>
          </summary>
     
          <div className="px-6 transition-all duration-1000 ease-in-out
            opacity-0 scale-95 -translate-y- blur-0
            group-open:opacity-100 group-open:scale-100
            group-open:translate-y-0.5 group-open:blur-none
            transform-gpu will-change-transform py-2   text-gray-700 bg-[#F9F5F2] rounded-b-xl border-b border-[#e0d8d3] text-sm lg:text-base xl:text-lg space-y-2
            "
          >
            {item.answer.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </details>
      ))}
              </div>
            </div>
            <div className="hidden w-[30%] lg:flex flex-col justify-between">
              <div className="w-full flex justify-center">
                <Image width={400} height={100} src={OBJECTS} alt=" FAQ object image" className="w-5/6 h-auto" />
              </div>
              <div className="w-full flex justify-center">
               <Image width={400} height={100} src={announce} alt="FAQ announce image" className="w-5/6 h-auto" />
              </div>
              <div className="w-full flex justify-center">
                 <Image width={400} height={100} src={dots} alt="FAQ dots design" className="w-5/6 h-auto" />
              </div>
            </div>
          </div>
        </div>
      );
    };


