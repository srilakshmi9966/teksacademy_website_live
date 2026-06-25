import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";
export const metadata = {
  title: "Software Testing Interview Questions and Answers",
  description:
    "Get ready for your Software Testing interview questions and expert answers. Master the essential concepts with detailed solutions and tips for testing roles.",
};
const interviewques = [
  {
    id: 1,
    question: ["1. What is software testing?"],
    answer: [
      "Software testing is the process of executing a program or application with the intent of finding errors, verifying that the software performs as expected, and ensuring it meets specified requirements."
    ]
  },
  {
    id: 2,
    question: ["2. What are the main types of software testing?"],
    answer: [
      "The main types include Functional Testing (validating features), Non-Functional Testing (performance, usability), Regression Testing, Unit Testing, Integration Testing, System Testing, and Acceptance Testing."
    ]
  },
  {
    id: 3,
    question: ["3. What is manual testing?"],
    answer: [
      "Manual testing involves human testers executing test cases without the help of automation tools to identify any defects or issues in the software."
    ]
  },
  {
    id: 4,
    question: ["4. What is automation testing?"],
    answer: [
      "Automation testing uses software tools to run tests automatically, compare actual and expected outcomes, and report the results, which increases speed, consistency, and coverage."
    ]
  },
  {
    id: 5,
    question: ["5. What are some popular automation testing tools?"],
    answer: [
      "Examples include Selenium, QTP/UFT, TestComplete, Appium, JUnit, NUnit, and Robot Framework."
    ]
  },
  {
    id: 6,
    question: ["6. What is Selenium?"],
    answer: [
      "Selenium is an open-source automation tool used primarily for web application testing. It supports multiple programming languages and browsers."
    ]
  },
  {
    id: 7,
    question: ["7. What are the different components of Selenium?"],
    answer: [
      "Components include Selenium WebDriver, Selenium IDE (a record/playback tool), Selenium Grid (for distributed testing), and Selenium RC (deprecated)."
    ]
  },
  {
    id: 8,
    question: ["8. What is Selenium WebDriver?"],
    answer: [
      "Selenium WebDriver is a browser automation framework that allows testers to control web browsers programmatically, supporting multiple languages such as Java, C#, Python, etc."
    ]
  },
  {
    id: 9,
    question: ["9. How does Selenium Grid work?"],
    answer: [
      "Selenium Grid allows execution of tests on different machines and browsers in parallel by distributing the test cases across various nodes connected to a central hub."
    ]
  },
  {
    id: 10,
    question: ["10. What are locators in Selenium?"],
    answer: [
      "Locators are used to identify elements on a web page. Examples include ID, Name, Class Name, Tag Name, Link Text, Partial Link Text, XPath, and CSS Selector."
    ]
  },
  {
    id: 11,
    question: ["11. What is QTP/UFT?"],
    answer: [
      "QuickTest Professional, now called Unified Functional Testing (UFT), is an automation testing tool by Micro Focus used for functional and regression testing of desktop, web, and mobile applications."
    ]
  },
  {
    id: 12,
    question: ["12. What scripting language is used in UFT?"],
    answer: [
      "UFT uses VBScript as its scripting language."
    ]
  },
  {
    id: 13,
    question: ["13. Can you explain what Appium is used for?"],
    answer: [
      "Appium is an open-source tool used for automating mobile application testing on iOS, Android, and Windows platforms. It supports native, hybrid, and mobile web apps."
    ]
  },
  {
    id: 14,
    question: ["14. What is the role of Test Complete?"],
    answer: [
      "Test Complete is a commercial automation testing tool that supports functional testing for desktop, mobile, and web applications. It provides both record & playback features and script-based testing in multiple languages."
    ]
  },
  {
    id: 15,
    question: ["15. What is the use of the Robot Framework?"],
    answer: [
      "The Robot Framework is an open-source automation framework that uses keyword-driven testing to simplify test automation for various applications, integrating with Selenium, Appium, and more."
    ]
  },
  {
    id: 16,
    question: ["16. What is a test script?"],
    answer: [
      "A test script is a set of instructions written in a programming language or as keywords in a tool that automates the execution of tests on an application."
    ]
  },
  {
    id: 17,
    question: ["17. What is a test case?"],
    answer: [
      "A test case is a documented set of actions, conditions, and expected results developed to verify a particular aspect of an application's functionality."
    ]
  },
  {
    id: 18,
    question: ["18. What is test automation framework?"],
    answer: [
      "An automation framework is a structured set of guidelines, tools, and practices designed to help in creating and executing automated test cases effectively and maintainably."
    ]
  },
  {
    id: 19,
    question: ["19. What are the benefits of using a testing tool?"],
    answer: [
      "Benefits include increased test coverage, faster execution, reduced human error, repeatability, and improved efficiency in regression testing."
    ]
  },
  {
    id: 20,
    question: ["20. What is Continuous Integration (CI) in testing?"],
    answer: [
      "CI is a practice where developers integrate code into a shared repository frequently. Automated tests run on each integration to ensure new changes do not break existing functionality."
    ]
  },
  {
    id: 21,
    question: ["21. Can you explain what a build pipeline is?"],
    answer: [
      "A build pipeline automates the process of code compilation, testing, and deployment. Tools like Jenkins or Bamboo are commonly used to integrate testing tools in the pipeline."
    ]
  },
  {
    id: 22,
    question: ["22. What is JIRA, and how is it used in testing?"],
    answer: [
      "JIRA is a widely used issue tracking and project management tool that helps in managing defects, test cases, and automating workflows to track the testing process."
    ]
  },
  {
    id: 23,
    question: ["23. What is TestRail?"],
    answer: [
      "TestRail is a test case management tool that provides a central place to manage test cases, plan and run test execution, and generate reports."
    ]
  },
  {
    id: 24,
    question: ["24. What is the purpose of a bug tracking tool?"],
    answer: [
      "Bug tracking tools help log, track, and manage defects found during the testing process, ensuring that issues are documented and resolved efficiently."
    ]
  },
  {
    id: 25,
    question: ["25. What is a test environment?"],
    answer: [
      "A test environment is a setup of software and hardware where tests are executed, simulating the production environment to ensure the system functions as intended."
    ]
  },
  {
    id: 26,
    question: ["26. What is regression testing and why is it important?"],
    answer: [
      "Regression testing is the process of re-running previously completed tests to ensure that changes haven’t introduced new faults in the application."
    ]
  },
  {
    id: 27,
    question: ["27. How do you determine which test cases to automate?"],
    answer: [
      "Test cases that are highly repetitive, have stable requirements, need to be run frequently, or require input data can be prioritized for automation."
    ]
  },
  {
    id: 28,
    question: ["28. What is a smoke test?"],
    answer: [
      "A smoke test is a preliminary test to reveal simple failures severe enough to reject a prospective software release, verifying that the major functionalities work."
    ]
  },
  {
    id: 29,
    question: ["29. What is sanity testing?"],
    answer: [
      "Sanity testing is a subset of regression testing performed to check if specific functionality works after changes, often a narrower test scope than smoke testing."
    ]
  },
  {
    id: 30,
    question: ["30. What is the difference between black-box and white-box testing?"],
    answer: [
      "Black-box testing: Tests the application's functionality without viewing internal code or structure.",
      "White-box testing: Involves looking at the code structure and internal workings of the application."
    ]
  },
  {
    id: 31,
    question: ["31. What is a test plan?"],
    answer: [
      "A test plan is a document outlining the strategy, objectives, resources, schedule, and scope of testing activities for a project."
    ]
  },
  {
    id: 32,
    question: ["32. What is meant by data-driven testing?"],
    answer: [
      "Data-driven testing is an approach where test data is externalized, often in spreadsheets or databases, and tests are executed repeatedly with different sets of data."
    ]
  },
  {
    id: 33,
    question: ["33. What is keyword-driven testing?"],
    answer: [
      "Keyword-driven testing is a methodology where test cases are designed using keywords, making the tests easier to understand and maintain, with logic handled by an underlying framework."
    ]
  },
  {
    id: 34,
    question: ["34. What is behavior-driven development (BDD)?"],
    answer: [
      "BDD is an agile approach that encourages collaboration between developers, testers, and non-technical stakeholders. Test scenarios are written in natural language using tools like Cucumber."
    ]
  },
  {
    id: 35,
    question: ["35. How does Cucumber work?"],
    answer: [
      "Cucumber uses Gherkin syntax to define test scenarios in plain language. These scenarios are then mapped to code (step definitions) that execute the corresponding automation steps."
    ]
  },
  {
    id: 36,
    question: ["36. What is a test harness?"],
    answer: [
      "A test harness is the collection of software and test data configured to test a program unit or system. It typically includes test scripts, drivers, and any auxiliary tools."
    ]
  },
  {
    id: 37,
    question: ["37. What is an API testing tool?"],
    answer: [
      "API testing tools, like Postman or SoapUI, are used to test application programming interfaces by sending requests, verifying responses, and ensuring the APIs work as intended."
    ]
  },
  {
    id: 38,
    question: ["38. What is Postman and how is it used?"],
    answer: [
      "Postman is a popular API testing tool that allows developers and testers to create, send, and manage API requests, automate test cases, and view responses."
    ]
  },
  {
    id: 39,
    question: ["39. What is LoadRunner?"],
    answer: [
      "LoadRunner is a performance testing tool from Micro Focus used to simulate virtual users and analyze system behavior under load, measuring response times and resource utilization."
    ]
  },
  {
    id: 40,
    question: ["40. What is JMeter?"],
    answer: [
      "Apache JMeter is an open-source performance testing tool designed to load test functional behavior and measure performance of web applications and other services."
    ]
  },
  {
    id: 41,
    question: ["41. What is the difference between performance testing and load testing?"],
    answer: [
      "Performance testing assesses the responsiveness and stability of an application under normal conditions, while load testing determines how the system handles increased user loads."
    ]
  },
  {
    id: 42,
    question: ["42. What is continuous testing?"],
    answer: [
      "Continuous testing is the practice of integrating automated testing into the software delivery pipeline to ensure rapid and reliable feedback throughout the development cycle."
    ]
  },
  {
    id: 43,
    question: ["43. What is test automation reporting?"],
    answer: [
      "It involves generating reports from automated tests that summarize test runs, highlight pass/fail statuses, and provide logs for debugging."
    ]
  },
  {
    id: 44,
    question: ["44. How do you integrate automation tools with CI/CD pipelines?"],
    answer: [
      "Automation tests can be executed as part of the build process in CI/CD pipelines using tools like Jenkins, Bamboo, or GitLab CI, which trigger tests on code changes and report results."
    ]
  },
  {
    id: 45,
    question: ["45. What are some challenges in test automation?"],
    answer: [
      "Common challenges include test maintenance, handling dynamic elements, dealing with browser compatibility issues, synchronization problems, and initial setup overhead."
    ]
  },
  {
    id: 46,
    question: ["46. How do you handle dynamic web elements in Selenium?"],
    answer: [
      "Using strategies like explicit waits, dynamic XPath/CSS selectors, and incorporating unique attributes that change less frequently helps manage dynamic elements."
    ]
  },
  {
    id: 47,
    question: ["47. What is the role of version control in test automation?"],
    answer: [
      "Version control (e.g., Git) manages changes to test scripts, allows for collaborative development, and helps track revisions in test automation projects."
    ]
  },
  {
    id: 48,
    question: ["48. What is the importance of modular test design?"],
    answer: [
      "Modular design breaks tests into reusable components, making scripts easier to maintain, update, and debug."
    ]
  },
  {
    id: 49,
    question: ["49. What is exploratory testing in the context of automation?"],
    answer: [
      "While exploratory testing is largely manual, automation can help log sessions and inputs used during exploratory testing to assist in reproducing defects."
    ]
  },
  {
    id: 50,
    question: ["50. How do you decide between manual and automation testing?"],
    answer: [
      "The choice depends on factors like test case repetitiveness, complexity, frequency of test execution, and available resources. Repetitive and stable test cases favor automation, while exploratory and ad-hoc tests are better suited for manual testing."
    ]
  }
];


export default function  softwareTesting () {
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

