import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";
export const metadata = {
  title: "Business Analytics Interview Questions and Answers",
  description:
    "Get job-ready Business Analytics interview with the most asked questions and expert answers. Learn key concepts and tips to excel in business analytics roles.",
};
const interviewques = [
  {
    number: 1,
    id: 1,
    question: ["1. What is business analytics?"],
    answer: [
      "Business analytics is the process of using data, statistical analysis, and modeling to make business decisions and gain insights."
    ]
  },
  {
    number: 2,
    id: 2,
    question: ["2. What are the types of business analytics?"],
    answer: [
      "The three main types are Descriptive (what happened), Predictive (what might happen), and Prescriptive (what should be done)."
    ]
  },
  {
    number: 3,
    id: 3,
    question: ["3. How does business intelligence differ from business analytics?"],
    answer: [
      "Business intelligence focuses on reporting past and current data, while business analytics emphasizes future predictions and optimization."
    ]
  },
  {
    number: 4,
    id: 4,
    question: ["4. What is the role of a business analyst?"],
    answer: [
      "A business analyst identifies business needs, gathers requirements, and provides data-driven solutions to improve processes."
    ]
  },
  {
    number: 5,
    id: 5,
    question: ["5. What tools are commonly used in business analytics?"],
    answer: [
      "Popular tools include Excel, SQL, Tableau, Power BI, Python, R, and SAS."
    ]
  },
  {
    number: 6,
    id: 6,
    question: ["6. What is data cleaning?"],
    answer: [
      "Data cleaning is the process of fixing or removing incorrect, corrupted, or incomplete data to improve data quality."
    ]
  },
  {
    number: 7,
    id: 7,
    question: ["7. Why is data visualization important?"],
    answer: [
      "It helps present data in an easily understandable format, revealing patterns, trends, and outliers that support better decision-making."
    ]
  },
  {
    number: 8,
    id: 8,
    question: ["8. What are key performance indicators (KPIs)?"],
    answer: [
      "KPIs are measurable values that indicate how effectively a company is achieving its business objectives."
    ]
  },
  {
    number: 9,
    id: 9,
    question: ["9. What is correlation?"],
    answer: [
      "Correlation measures the strength and direction of a linear relationship between two variables."
    ]
  },
  {
    number: 10,
    id: 10,
    question: ["10. What is regression analysis?"],
    answer: [
      "Regression is a statistical method used to examine the relationship between a dependent variable and one or more independent variables."
    ]
  },
  {
    number: 11,
    id: 11,
    question: ["11. What is the difference between mean, median, and mode?"],
    answer: [
      "• Mean: Average value",
      "• Median: Middle value",
      "• Mode: Most frequently occurring value"
    ]
  },
  {
    number: 12,
    id: 12,
    question: ["12. What is standard deviation?"],
    answer: [
      "Standard deviation shows the dispersion or spread of a dataset relative to its mean."
    ]
  },
  {
    number: 13,
    id: 13,
    question: ["13. What is a p-value?"],
    answer: [
      "A p-value indicates the probability that the observed results happened by chance. A lower p-value suggests statistical significance."
    ]
  },
  {
    number: 14,
    id: 14,
    question: ["14. What is hypothesis testing?"],
    answer: [
      "It is a method to test an assumption about a population parameter using sample data."
    ]
  },
  {
    number: 15,
    id: 15,
    question: ["15. What is the difference between Type I and Type II errors?"],
    answer: [
      "• Type I: False positive (rejecting a true null hypothesis)",
      "• Type II: False negative (failing to reject a false null hypothesis)"
    ]
  },
  {
    number: 16,
    id: 16,
    question: ["16. What is the use of SQL in business analytics?"],
    answer: [
      "SQL is used to extract, manipulate, and manage data from relational databases for analysis."
    ]
  },
  {
    number: 17,
    id: 17,
    question: ["17. What is a JOIN in SQL?"],
    answer: [
      "A JOIN combines rows from two or more tables based on a related column between them."
    ]
  },
  {
    number: 18,
    id: 18,
    question: ["18. What is the difference between INNER JOIN and LEFT JOIN?"],
    answer: [
      "• INNER JOIN: Returns matching rows from both tables",
      "• LEFT JOIN: Returns all rows from the left table and matching rows from the right"
    ]
  },
  {
    number: 19,
    id: 19,
    question: ["19. What is a dashboard?"],
    answer: [
      "A dashboard is a visual representation of key data metrics and trends, typically created using tools like Power BI or Tableau."
    ]
  },
  {
    number: 20,
    id: 20,
    question: ["20. What is data warehousing?"],
    answer: [
      "A data warehouse is a central repository where data is stored for reporting and analysis purposes."
    ]
  },
  {
    number: 21,
    id: 21,
    question: ["21. What is predictive analytics?"],
    answer: [
      "Predictive analytics uses statistical models and machine learning to forecast future outcomes based on historical data."
    ]
  },
  {
    number: 22,
    id: 22,
    question: ["22. What is logistic regression used for?"],
    answer: [
      "Logistic regression is used to predict binary outcomes (like yes/no, success/failure) based on independent variables."
    ]
  },
  {
    number: 23,
    id: 23,
    question: ["23. What is clustering?"],
    answer: [
      "Clustering is a machine learning technique that groups similar data points into clusters based on shared features."
    ]
  },
  {
    number: 24,
    id: 24,
    question: ["24. What is time series analysis?"],
    answer: [
      "It is used to analyze data points collected over time to identify trends, seasonality, and forecast future values."
    ]
  },
  {
    number: 25,
    id: 25,
    question: ["25. What is optimization in business analytics?"],
    answer: [
      "Optimization involves finding the best solution from a set of alternatives to maximize or minimize a business objective."
    ]
  },
  {
    number: 26,
    id: 26,
    question: ["26. Describe a situation where you solved a business problem using analytics."],
    answer: [
      "(Example: Used Excel and SQL to analyze sales data and identified a drop in performance, leading to a successful pricing strategy revision.)"
    ]
  },
  {
    number: 27,
    id: 27,
    question: ["27. How would you handle missing data in a dataset?"],
    answer: [
      "Options include deleting, imputing values using mean/median, or using algorithms that handle missing values."
    ]
  },
  {
    number: 28,
    id: 28,
    question: ["28. How do you prioritize tasks in a data analysis project?"],
    answer: [
      "By assessing business impact, data availability, timeline, and complexity of analysis."
    ]
  },
  {
    number: 29,
    id: 29,
    question: ["29. How do you validate your findings?"],
    answer: [
      "Cross-validation, statistical testing, and reviewing with stakeholders help ensure the accuracy of insights."
    ]
  },
  {
    number: 30,
    id: 30,
    question: ["30. What would you do if your analysis contradicts management’s opinion?"],
    answer: [
      "Present the data objectively with visualizations and explain the methodology clearly to support your conclusions."
    ]
  },
  {
    number: 31,
    id: 31,
    question: ["31. What is market basket analysis?"],
    answer: [
      "It’s a technique to find relationships between items bought together, often used in cross-selling strategies."
    ]
  },
  {
    number: 32,
    id: 32,
    question: ["32. How do you measure customer retention?"],
    answer: [
      "By calculating metrics like churn rate, retention rate, or customer lifetime value over a given time period."
    ]
  },
  {
    number: 33,
    id: 33,
    question: ["33. What is A/B testing?"],
    answer: [
      "A/B testing compares two versions of a product or webpage to see which performs better based on key metrics."
    ]
  },
  {
    number: 34,
    id: 34,
    question: ["34. What is the difference between qualitative and quantitative analysis?"],
    answer: [
      "• Qualitative: Non-numeric, like customer feedback",
      "• Quantitative: Numeric, like sales figures or survey scores"
    ]
  },
  {
    number: 35,
    id: 35,
    question: ["35. How would you use data to improve a product?"],
    answer: [
      "By analyzing user feedback, feature usage data, and performance metrics to recommend improvements."
    ]
  },
  {
    number: 36,
    id: 36,
    question: ["36. How do you explain complex data findings to non-technical stakeholders?"],
    answer: [
      "Use visuals, simplify language, and focus on insights and business impact rather than technical details."
    ]
  },
  {
    number: 37,
    id: 37,
    question: ["37. What is storytelling with data?"],
    answer: [
      "It’s the art of communicating data insights in a compelling and meaningful way to influence decision-making."
    ]
  },
  {
    number: 38,
    id: 38,
    question: ["38. What is a data-driven decision?"],
    answer: [
      "A decision based on analysis of actual data rather than intuition or opinion."
    ]
  },
  {
    number: 39,
    id: 39,
    question: ["39. How often should dashboards be updated?"],
    answer: [
      "Depending on business needs—real-time for operational dashboards, or weekly/monthly for strategic ones."
    ]
  },
  {
    number: 40,
    id: 40,
    question: ["40. What is drill-down in reporting?"],
    answer: [
      "It refers to exploring data at a more detailed level, such as moving from sales by region to sales by city."
    ]
  },
  {
    number: 41,
    id: 41,
    question: ["41. What made you choose a career in business analytics?"],
    answer: [
      "The blend of data, problem-solving, and business impact attracted me to this dynamic and growing field."
    ]
  },
  {
    number: 42,
    id: 42,
    question: ["42. What’s your favorite analytics tool and why?"],
    answer: [
      "(Example: Tableau, because it’s intuitive and great for creating interactive dashboards."
    ]
  },
  {
    number: 43,
    id: 43,
    question: ["43. What skills are important for a business analyst?"],
    answer: [
      "Analytical thinking, communication, SQL, Excel, domain knowledge, and problem-solving."
    ]
  },
  {
    number: 44,
    id: 44,
    question: ["44. What challenges have you faced in data analysis?"],
    answer: [
      "Challenges include incomplete data, misaligned KPIs, or lack of stakeholder clarity—but these are opportunities to add value."
    ]
  },
  {
    number: 45,
    id: 45,
    question: ["45. How do you stay updated in the analytics field?"],
    answer: [
      "Through blogs, online courses, LinkedIn communities, and platforms like Coursera or Kaggle."
    ]
  },
  {
    number: 46,
    id: 46,
    question: ["46. Your manager needs insights from a large dataset. How do you approach it?"],
    answer: [
      "Understand the business question, clean the data, perform EDA (exploratory data analysis), and present actionable insights."
    ]
  },
  {
    number: 47,
    id: 47,
    question: ["47. How do you measure the success of a business analytics project?"],
    answer: [
      "By evaluating outcomes like improved KPIs, cost reduction, customer satisfaction, or faster decision-making."
    ]
  },
  {
    number: 48,
    id: 48,
    question: ["48. You find a data anomaly. What do you do?"],
    answer: [
      "Investigate the root cause, check for errors, verify data sources, and communicate findings."
    ]
  },
  {
    number: 49,
    id: 49,
    question: ["49. A stakeholder requests last-minute changes to a dashboard. What’s your response?"],
    answer: [
      "Assess the urgency and impact, and accommodate the request if feasible while setting realistic expectations."
    ]
  },
  {
    number: 50,
    id: 50,
    question: ["50. Where do you see yourself in the next 2–3 years?"],
    answer: [
      "Expanding my expertise in analytics, mastering advanced tools, and contributing to strategic decision-making in the organization."
    ]
  }
];


export default function businessAnalytics  ()  {
  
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


