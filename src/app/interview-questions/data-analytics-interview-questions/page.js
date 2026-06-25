import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";
export const metadata = {
  title: "Top Data Analytics Interview Questions and Answers",
  description:
    "Prepare for your Data Analytics interview with essential questions and expert answers. Get insights and tips to stand out in the field of data analytics.",
};
const interviewques = [
  {
    id: 1,
    question: ["1. What is data analytics?"],
    answer: [
      "Data analytics is the process of examining data sets to draw conclusions, identify patterns, and make informed decisions."
    ]
  },
  {
    id: 2,
    question: ["2. What are the types of data analytics?"],
    answer: [
      "Descriptive, Diagnostic, Predictive, and Prescriptive analytics."
    ]
  },
  {
    id: 3,
    question: ["3. What is the difference between data analytics and data science?"],
    answer: [
      "Data analytics focuses on analyzing existing data for insights, while data science includes building models and algorithms to predict or automate decisions."
    ]
  },
  {
    id: 4,
    question: ["4. What are the steps in a data analytics project?"],
    answer: [
      "Define objectives, collect data, clean data, analyze data, interpret results, and communicate insights."
    ]
  },
  {
    id: 5,
    question: ["5. What is data cleaning?"],
    answer: [
      "The process of correcting, removing, or filling in inaccurate or incomplete data."
    ]
  },
  {
    id: 6,
    question: ["6. What is data wrangling?"],
    answer: [
      "The process of transforming and mapping raw data into a usable format."
    ]
  },
  {
    id: 7,
    question: ["7. What is data visualization and why is it important?"],
    answer: [
      "It's the graphical representation of data to make trends, patterns, and outliers easier to understand."
    ]
  },
  {
    id: 8,
    question: ["8. What tools are used for data analytics?"],
    answer: [
      "Excel, SQL, Python, R, Tableau, Power BI, SAS, and Apache Spark."
    ]
  },
  {
    id: 9,
    question: ["9. What is a data warehouse?"],
    answer: [
      "A centralized repository for storing integrated data from different sources for analysis and reporting."
    ]
  },
  {
    id: 10,
    question: ["10. What is ETL?"],
    answer: [
      "Extract, Transform, Load – a process for collecting data from various sources, converting it into the proper format, and loading it into a database or warehouse."
    ]
  },
  {
    id: 11,
    question: ["11. What is SQL?"],
    answer: [
      "Structured Query Language – used to query, update, and manage relational databases."
    ]
  },
  {
    id: 12,
    question: ["12. What’s the difference between INNER JOIN and OUTER JOIN in SQL?"],
    answer: [
      "INNER JOIN returns matching rows from both tables, while OUTER JOIN returns matched and unmatched rows from one or both tables."
    ]
  },
  {
    id: 13,
    question: ["13. What is normalization?"],
    answer: [
      "Organizing database tables to reduce redundancy and improve data integrity."
    ]
  },
  {
    id: 14,
    question: ["14. What is denormalization?"],
    answer: [
      "Combining tables to improve read performance, at the cost of redundancy."
    ]
  },
  {
    id: 15,
    question: ["15. What is a primary key?"],
    answer: [
      "A column or set of columns that uniquely identifies each row in a table."
    ]
  },
  {
    id: 16,
    question: ["16. What is a foreign key?"],
    answer: [
      "A key used to link two tables, referencing a primary key in another table."
    ]
  },
  {
    id: 17,
    question: ["17. What is data mining?"],
    answer: [
      "The process of discovering patterns, trends, and relationships in large datasets."
    ]
  },
  {
    id: 18,
    question: ["18. What is regression analysis?"],
    answer: [
      "A technique to model and analyze relationships between variables."
    ]
  },
  {
    id: 19,
    question: ["19. What is correlation?"],
    answer: [
      "A measure of the relationship between two variables (positive, negative, or no correlation)."
    ]
  },
  {
    id: 20,
    question: ["20. What is hypothesis testing?"],
    answer: [
      "A method to test an assumption about a population parameter using sample data."
    ]
  },
  {
    id: 21,
    question: ["21. What is a p-value?"],
    answer: [
      "The probability of obtaining test results at least as extreme as the results actually observed, assuming the null hypothesis is true."
    ]
  },
  {
    id: 22,
    question: ["22. What is a confidence interval?"],
    answer: [
      "A range within which we expect the true population parameter to fall, with a certain level of confidence (e.g., 95%)."
    ]
  },
  {
    id: 23,
    question: ["23. What is standard deviation?"],
    answer: [
      "A measure of how spread out the numbers are in a dataset."
    ]
  },
  {
    id: 24,
    question: ["24. What is variance?"],
    answer: [
      "The average of the squared differences from the mean; it's the square of the standard deviation."
    ]
  },
  {
    id: 25,
    question: ["25. What is a histogram?"],
    answer: [
      "A graphical representation showing the distribution of data using bars."
    ]
  },
  {
    id: 26,
    question: ["26. What is a box plot?"],
    answer: [
      "A chart that shows the median, quartiles, and outliers in a dataset."
    ]
  },
  {
    id: 27,
    question: ["27. What are outliers?"],
    answer: [
      "Data points that significantly differ from others in a dataset."
    ]
  },
  {
    id: 28,
    question: ["28. What is time series analysis?"],
    answer: [
      "Analyzing time-ordered data points to identify trends, seasonality, and forecasting patterns."
    ]
  },
  {
    id: 29,
    question: ["29. What is clustering?"],
    answer: [
      "An unsupervised learning method to group similar data points together."
    ]
  },
  {
    id: 30,
    question: ["30. What is classification?"],
    answer: [
      "A supervised learning method to predict categories based on input features."
    ]
  },
  {
    id: 31,
    question: ["31. What is dimensionality reduction?"],
    answer: [
      "Reducing the number of input variables in a dataset while preserving important information."
    ]
  },
  {
    id: 32,
    question: ["32. What is PCA (Principal Component Analysis)?"],
    answer: [
      "A technique used for dimensionality reduction by transforming variables into a new set of uncorrelated variables."
    ]
  },
  {
    id: 33,
    question: ["33. What is the difference between supervised and unsupervised learning?"],
    answer: [
      "Supervised learning uses labeled data; unsupervised learning uses unlabeled data."
    ]
  },
  {
    id: 34,
    question: ["34. What is overfitting?"],
    answer: [
      "When a model learns the training data too well, including noise, and performs poorly on new data."
    ]
  },
  {
    id: 35,
    question: ["35. What is underfitting?"],
    answer: [
      "When a model is too simple to capture the patterns in the data."
    ]
  },
  {
    id: 36,
    question: ["36. What is cross-validation?"],
    answer: [
      "A method to test model performance by dividing data into training and testing sets multiple times."
    ]
  },
  {
    id: 37,
    question: ["37. What is feature engineering?"],
    answer: [
      "Creating new input features from existing ones to improve model performance."
    ]
  },
  {
    id: 38,
    question: ["38. What is a confusion matrix?"],
    answer: [
      "A table to evaluate the performance of a classification model by comparing actual vs predicted values."
    ]
  },
  {
    id: 39,
    question: ["39. What is precision?"],
    answer: [
      "The number of true positives divided by the number of predicted positives."
    ]
  },
  {
    id: 40,
    question: ["40. What is recall?"],
    answer: [
      "The number of true positives divided by the number of actual positives."
    ]
  },
  {
    id: 41,
    question: ["41. What is F1 Score?"],
    answer: [
      "The harmonic mean of precision and recall, used for imbalanced classes."
    ]
  },
  {
    id: 42,
    question: ["42. What is big data?"],
    answer: [
      "Large volumes of data that are too complex for traditional processing tools."
    ]
  },
  {
    id: 43,
    question: ["43. What is Hadoop?"],
    answer: [
      "An open-source framework for storing and processing big data across clusters of computers."
    ]
  },
  {
    id: 44,
    question: ["44. What is Apache Spark?"],
    answer: [
      "A fast and general-purpose engine for big data processing, with support for SQL, machine learning, and more."
    ]
  },
  {
    id: 45,
    question: ["45. What is data governance?"],
    answer: [
      "The management of data availability, usability, integrity, and security."
    ]
  },
  {
    id: 46,
    question: ["46. What is metadata?"],
    answer: [
      "Data that describes other data (e.g., data type, format, source)."
    ]
  },
  {
    id: 47,
    question: ["47. What is anomaly detection?"],
    answer: [
      "Identifying unusual patterns that do not conform to expected behavior."
    ]
  },
  {
    id: 48,
    question: ["48. What are KPIs (Key Performance Indicators)?"],
    answer: [
      "Metrics that measure the performance and success of an organization or activity."
    ]
  },
  {
    id: 49,
    question: ["49. What is a dashboard?"],
    answer: [
      "A visual display of key metrics and trends used to monitor business performance."
    ]
  },
  {
    id: 50,
    question: ["50. How do you deal with missing data?"],
    answer: [
      "Options include removal, imputation (mean, median, mode), or using algorithms that support missing values."
    ]
  }
];
export default function DataAnalytics ()  {
 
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


