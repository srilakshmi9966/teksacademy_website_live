import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";
export const metadata = {
  title: "Data Science Interview Questions and Answers | Teks Academy",
  description:
    "Crack Data Science interview with top questions and expert answers. Get comprehensive explanations and tips for excelling in Data Science roles.",
};
const interviewques = [
  {
    id: 1,
    question: ["1. What is Data Science?"],
    answer: [
      "Data Science is a multidisciplinary field combining statistics, machine learning, data analysis, and programming to extract insights from data.",
      "Unlike traditional data analysis, which focuses on past trends, Data Science involves predictive modeling and automation for decision-making.",
      "It uses tools like Python, R, SQL, and cloud platforms to handle large, structured and unstructured datasets."
    ]
  },
  {
    id: 2,
    question: ["2. What is the difference between AI and Data Science?"],
    answer: [
      "AI creates intelligent machines, while Data Science extracts insights from data to aid decisions."
    ]
  },
  {
    id: 3,
    question: ["3. What is the role of a Data Scientist?"],
    answer: [
      "A Data Scientist analyzes data, builds models, and helps in data-driven decision-making."
    ]
  },
  {
    id: 4,
    question: ["4. What is the CRISP-DM process?"],
    answer: [
      "CRISP-DM is a standard process for data mining that includes six phases from understanding to deployment."
    ]
  },
  {
    id: 5,
    question: ["5. What are the types of machine learning?"],
    answer: [
      "The main types are supervised, unsupervised, and reinforcement learning.",
      "Supervised Learning: Trains models on labeled data for tasks like classification and regression.",
      "Unsupervised Learning: Discovers patterns in unlabeled data using clustering or dimensionality reduction.",
      "Reinforcement Learning: Learns through interactions and feedback in the form of rewards or penalties, used in robotics and games."
    ]
  },
  {
    id: 6,
    question: ["6. What is supervised learning?"],
    answer: [
      "Supervised learning trains a model on labeled data to predict outcomes for new data."
    ]
  },
  {
    id: 7,
    question: ["7. What is unsupervised learning?"],
    answer: [
      "Unsupervised learning finds patterns or structures in unlabeled data."
    ]
  },
  {
    id: 8,
    question: ["8. What is a confusion matrix?"],
    answer: [
      "It is a table used to describe the performance of a classification model.",
      "It shows the number of true positives, false positives, true negatives, and false negatives."
    ]
  },
  {
    id: 9,
    question: ["9. What is precision and recall?"],
    answer: [
      "Precision is the ratio of true positives to all predicted positives, important when false positives are costly.",
      "Recall is the ratio of true positives to all actual positives, critical when missing positives is costly.",
      "The F1-score balances Precision and Recall, making it useful in imbalanced datasets."
    ]
  },
  {
    id: 10,
    question: ["10. What is overfitting?"],
    answer: [
      "Overfitting occurs when a model performs well on training data but poorly on unseen data.",
      "It happens when the model learns noise instead of the underlying pattern."
    ]
  },
  {
    id: 11,
    question: ["11. What is underfitting?"],
    answer: [
      "Underfitting occurs when a model is too simple to capture the underlying patterns in data.",
      "It results in poor performance on both training and test data."
    ]
  },
  {
    id: 12,
    question: ["12. What is cross-validation?"],
    answer: [
      "Cross-validation splits data into subsets to train and validate a model multiple times for better accuracy."
    ]
  },
  {
    id: 13,
    question: ["13. What is feature engineering?"],
    answer: [
      "Feature engineering involves creating new input features from raw data to improve model performance."
    ]
  },
  {
    id: 14,
    question: ["14. What is normalization?"],
    answer: [
      "Normalization scales data between 0 and 1 to ensure all features contribute equally."
    ]
  },
  {
    id: 15,
    question: ["15. What is standardization?"],
    answer: [
      "Standardization scales data to have a mean of 0 and standard deviation of 1."
    ]
  },
  {
    id: 16,
    question: ["16. What is the difference between classification and regression?"],
    answer: [
      "Classification predicts categories while regression predicts continuous values."
    ]
  },
  {
    id: 17,
    question: ["17. What is logistic regression?"],
    answer: [
      "Logistic regression is used to predict binary outcomes using a logistic function."
    ]
  },
  {
    id: 18,
    question: ["18. What is linear regression?"],
    answer: [
      "Linear regression models the relationship between a dependent variable and one or more independent variables."
    ]
  },
  {
    id: 19,
    question: ["19. What is clustering?"],
    answer: [
      "Clustering groups similar data points together without prior labeling."
    ]
  },
  {
    id: 20,
    question: ["20. What is K-means clustering?"],
    answer: [
      "K-means partitions data into K clusters based on feature similarity."
    ]
  },
  {
    id: 21,
    question: ["21. What is a decision tree?"],
    answer: [
      "A decision tree is a model that splits data into branches to make predictions based on features."
    ]
  },
  {
    id: 22,
    question: ["22. What is random forest?"],
    answer: [
      "Random forest is an ensemble of decision trees used for classification and regression."
    ]
  },
  {
    id: 23,
    question: ["23. What is a neural network?"],
    answer: [
      "A neural network is a set of algorithms inspired by the human brain for pattern recognition."
    ]
  },
  {
    id: 24,
    question: ["24. What is deep learning?"],
    answer: [
      "Deep learning is a subset of machine learning using multi-layered neural networks."
    ]
  },
  {
    id: 25,
    question: ["25. What is PCA?"],
    answer: [
      "Principal Component Analysis reduces data dimensions by transforming variables into uncorrelated components.",
      "It is useful for simplifying data, improving computation, and visualizing high-dimensional data."
    ]
  },
  {
    id: 26,
    question: ["26. What is hypothesis testing?"],
    answer: [
      "It’s a statistical method to make inferences about populations using sample data."
    ]
  },
  {
    id: 27,
    question: ["27. What is p-value?"],
    answer: [
      "P-value indicates the probability of getting test results at least as extreme as observed, under the null hypothesis."
    ]
  },
  {
    id: 28,
    question: ["28. What is correlation?"],
    answer: [
      "Correlation measures the linear relationship between two variables, ranging from -1 to +1."
    ]
  },
  {
    id: 29,
    question: ["29. What is variance and standard deviation?"],
    answer: [
      "Variance measures data spread; standard deviation is its square root, used to understand variability."
    ]
  },
  {
    id: 30,
    question: ["30. What is time series analysis?"],
    answer: [
      "Time series analysis studies data points collected over time to identify trends and patterns."
    ]
  },
  {
    id: 31,
    question: ["31. What is an outlier?"],
    answer: [
      "An outlier is a data point significantly different from other observations in the dataset."
    ]
  },
  {
    id: 32,
    question: ["32. What is EDA?"],
    answer: [
      "Exploratory Data Analysis involves summarizing and visualizing data to uncover patterns and anomalies."
    ]
  },
  {
    id: 33,
    question: ["33. What is data wrangling?"],
    answer: [
      "Data wrangling is the process of cleaning and transforming raw data for analysis."
    ]
  },
  {
    id: 34,
    question: ["34. What is the role of Python in Data Science?"],
    answer: [
      "Python is widely used in Data Science for data manipulation, analysis, and machine learning."
    ]
  },
  {
    id: 35,
    question: ["35. What are some Python libraries for Data Science?"],
    answer: [
      "Popular libraries include Pandas, NumPy, Matplotlib, Scikit-learn, and TensorFlow."
    ]
  },
  {
    id: 36,
    question: ["36. What is over-sampling?"],
    answer: [
      "Over-sampling increases minority class samples to balance imbalanced datasets."
    ]
  },
  {
    id: 37,
    question: ["37. What is a ROC curve?"],
    answer: [
      "ROC curve plots true positive rate vs. false positive rate to evaluate classification models."
    ]
  },
  {
    id: 38,
    question: ["38. What is model evaluation?"],
    answer: [
      "Model evaluation involves assessing model performance using metrics like accuracy, precision, and recall."
    ]
  },
  {
    id: 39,
    question: ["39. What is big data?"],
    answer: [
      "Big data refers to large, complex datasets that require advanced tools and methods to process."
    ]
  },
  {
    id: 40,
    question: ["40. What tools are used in Data Science?"],
    answer: [
      "Tools include Jupyter, Python, R, SQL, Tableau, and cloud platforms like AWS and Azure."
    ]
  },
  {
    id: 41,
    question: ["41. What is overfitting and how can it be prevented?"],
    answer: [
      "Overfitting occurs when a model learns both the signal and the noise in training data, leading to poor generalization on unseen data.",
      "It can be prevented using techniques such as cross-validation, pruning (in decision trees), regularization (L1/L2), and by reducing model complexity.",
      "Increasing training data and early stopping in neural networks also help mitigate overfitting."
    ]
  },
  {
    id: 42,
    question: ["42. Explain the difference between classification and regression."],
    answer: [
      "Classification is a type of supervised learning where the output variable is categorical (e.g., spam or not spam).",
      "Regression is also supervised learning, but the output is continuous (e.g., predicting house prices).",
      "Algorithms like logistic regression are used for classification, while linear regression is used for regression tasks."
    ]
  },
  {
    id: 43,
    question: ["43. What is a confusion matrix?"],
    answer: [
      "A confusion matrix is a performance measurement tool for classification problems.",
      "It shows the number of true positives, false positives, true negatives, and false negatives.",
      "It helps calculate metrics like accuracy, precision, recall, and F1-score."
    ]
  },
  {
    id: 44,
    question: ["44. What are outliers and how can they be handled?"],
    answer: [
      "Outliers are data points that deviate significantly from other observations in the dataset.",
      "They can be detected using statistical methods like IQR, Z-score, or visualization tools like box plots.",
      "Handling methods include removal, transformation, or capping using techniques like winsorization."
    ]
  },
  {
    id: 45,
    question: ["45. What is the curse of dimensionality?"],
    answer: [
      "The curse of dimensionality refers to the issues that arise when analyzing data in high-dimensional spaces.",
      "It leads to increased computational cost, sparsity, and reduced model performance.",
      "Dimensionality reduction techniques like PCA or feature selection can help address this issue."
    ]
  },
  {
    id: 46,
    question: ["46. What is cross-validation in Machine Learning?"],
    answer: [
      "Cross-validation is a technique to evaluate model performance and prevent overfitting.",
      "The dataset is split into 'k' subsets; the model is trained on 'k-1' parts and tested on the remaining part, repeated 'k' times.",
      "Common types include k-fold, stratified k-fold, and leave-one-out cross-validation."
    ]
  },
  {
    id: 47,
    question: ["47. What is the difference between bagging and boosting?"],
    answer: [
      "Bagging (Bootstrap Aggregating) reduces variance by training multiple models independently and averaging their results (e.g., Random Forest).",
      "Boosting reduces bias by training models sequentially, each correcting errors made by the previous one (e.g., AdaBoost, XGBoost).",
      "Both are ensemble techniques that improve model accuracy."
    ]
  },
  {
    id: 48,
    question: ["48. What are some common data preprocessing steps?"],
    answer: [
      "Common data preprocessing steps include: handling missing values, encoding categorical data, scaling/normalizing numerical values, and feature engineering.",
      "Other steps involve outlier detection, text preprocessing (for NLP), and dimensionality reduction.",
      "Preprocessing ensures the model receives clean, consistent input."
    ]
  },
  {
    id: 49,
    question: ["49. What is the role of a cost function in Machine Learning?"],
    answer: [
      "A cost function quantifies the error between predicted and actual values during training.",
      "It guides the model's learning process by adjusting weights to minimize this error.",
      "Examples include Mean Squared Error (MSE) for regression and Cross-Entropy Loss for classification."
    ]
  },
  {
    id: 50,
    question: ["50. What is ensemble learning in Machine Learning?"],
    answer: [
      "Ensemble learning combines predictions from multiple models to improve overall performance.",
      "It helps reduce variance, bias, or improve predictions depending on the ensemble method used.",
      "Popular techniques include Bagging, Boosting, and Stacking."
    ]
  }



];

export default function DataScience  ()  {
  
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

