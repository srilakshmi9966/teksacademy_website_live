import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";
export const metadata = {
  title: "Top Java Interview Questions and Answers | Teks Academy",
  description:
    "Master Java interviews with the most asked questions and answers. Get insights, explanations, and tips to help you succeed, from beginner to advanced level.",
};
const interviewques = [
  {
    id: 1,
    question: ["1. What is Full Stack Development in Java?"],
    answer: [
      "Full Stack Java Development means working on both the frontend and backend of a web application using Java technologies.",
      "The frontend involves HTML, CSS, JavaScript, and frameworks like Angular or React.",
      "The backend includes Java, Spring Boot, Hibernate, and REST APIs.",
      "The database layer can use MySQL, PostgreSQL, or MongoDB.",
      "Additionally, Full Stack developers work with tools like Git, Docker, and Jenkins for deployment and version control."
    ],
  },
  {
    id: 2,
    question: ["2. What are the key features of Java?"],
    answer: [
      "Java is a powerful, object-oriented programming language known for its platform independence via the JVM.",
      "It is robust and secure, thanks to automatic memory management and strong exception handling.",
      "Java supports multithreading for efficient resource use and includes a Just-In-Time (JIT) compiler to improve performance.",
      "Its vast ecosystem includes frameworks like Spring and Hibernate for enterprise applications."
    ],
  },
  {
    id: 3,
    question: ["3. Explain the Spring Boot architecture."],
    answer: [
      "Spring Boot simplifies Java application development by offering pre-configured settings on top of the Spring Framework.",
      "It includes Spring Core for dependency injection, Spring MVC for web requests, and Spring Data JPA for database interaction.",
      "Spring Boot supports embedded servers like Tomcat and has built-in microservices support for easier deployment and scalability."
    ],
  },
  {
    id: 4,
    question: ["4. What is Dependency Injection in Spring?"],
    answer: [
      "Dependency Injection (DI) is a design pattern used to manage object dependencies in Spring.",
      "Spring injects required components automatically using constructor, setter, or field injection.",
      "Using annotations like @Autowired, DI promotes modularity and easier testing of Java components."
    ],
  },
  {
    id: 5,
    question: ["5. What is REST API and how does Spring Boot implement it?"],
    answer: [
      "A REST API enables communication between systems over HTTP using methods like GET, POST, PUT, and DELETE.",
      "In Spring Boot, REST APIs are created using @RestController and @RequestMapping annotations.",
      "Endpoints like @GetMapping('/users') return JSON data, allowing client-server interaction."
    ],
  },
  {
    id: 6,
    question: ["6. What is Hibernate and how does it simplify database operations?"],
    answer: [
      "Hibernate is an ORM framework that maps Java objects to database tables.",
      "It allows developers to interact with databases using Java methods rather than SQL.",
      "Hibernate supports features like lazy loading, caching, and table generation with annotations like @Entity and @Table."
    ],
  },
  {
    id: 7,
    question: ["7. What is the difference between Monolithic and Microservices architecture?"],
    answer: [
      "Monolithic architecture combines all application components into a single unit, making scaling difficult as the app grows.",
      "Microservices break applications into small, independent services that communicate via APIs.",
      "Each service can be developed and scaled individually, making it ideal for large applications. Spring Boot is often used to build microservices."
    ],
  },
  {
    id: 8,
    question: ["8. How does Spring Security handle authentication?"],
    answer: [
      "Spring Security provides mechanisms for authentication and authorization in Java apps.",
      "It supports methods like basic auth, JWT, and OAuth2.",
      "With Spring Boot, user roles and access control can be configured using UserDetailsService, PasswordEncoder, and HttpSecurity."
    ],
  },
  {
    id: 9,
    question: ["9. What is the difference between GET and POST methods in REST?"],
    answer: [
      "GET is used to retrieve data and is idempotent, meaning repeated calls return the same result.",
      "POST is used to send data and typically creates new resources. It is not idempotent.",
      "Spring Boot handles GET with @GetMapping and POST with @PostMapping along with @RequestBody for data input."
    ],
  },
  {
    id: 10,
    question: ["10. How does Docker help in Full Stack Java Development?"],
    answer: [
      "Docker is a tool for containerizing applications with all their dependencies.",
      "In Java development, it is used to deploy Spring Boot apps, databases, and other services in isolated environments.",
      "Docker ensures consistency across development and production, and simplifies deployment via Dockerfiles."
    ],
  },
  {
    id: 11,
    question: ["11. What is the difference between JDK, JRE, and JVM?"],
    answer: [
      "JDK is the development kit, JRE runs Java applications, and JVM is the runtime engine that executes bytecode."
    ],
  },
  {
    id: 12,
    question: ["12. What are the main features of Java 8?"],
    answer: [
      "Java 8 introduced Lambda expressions, Stream API, Functional interfaces, and the new Date/Time API."
    ],
  },
  {
    id: 13,
    question: ["13. What is a RESTful web service?"],
    answer: [
      "RESTful services follow REST principles and use HTTP methods to perform CRUD operations on resources."
    ],
  },
  {
    id: 14,
    question: ["14. What is the use of Spring Boot?"],
    answer: [
      "Spring Boot simplifies Java application development by auto-configuring and reducing boilerplate code."
    ],
  },
  {
    id: 15,
    question: ["15. Explain the MVC architecture."],
    answer: [
      "MVC separates an application into Model (data), View (UI), and Controller (business logic)."
    ],
  },
  {
    id: 16,
    question: ["16. What is Hibernate and why is it used?"],
    answer: [
      "Hibernate is an ORM tool that maps Java objects to database tables, simplifying database operations."
    ],
  },
  {
    id: 17,
    question: ["17. What is the difference between HashMap and Hashtable?"],
    answer: [
      "HashMap is not synchronized and allows nulls, while Hashtable is synchronized and doesn't allow null keys."
    ],
  },
  {
    id: 18,
    question: ["18. What is the purpose of the `final` keyword in Java?"],
    answer: [
      "It is used to make variables constant, prevent method overriding, and inheritance of classes."
    ],
  },
  {
    id: 19,
    question: ["19. What are microservices?"],
    answer: [
      "Microservices are small, independent services that communicate over APIs and are deployable individually."
    ],
  },
  {
    id: 20,
    question: ["20. What is the role of the `@Autowired` annotation in Spring?"],
    answer: [
      "It automatically injects dependencies by type into Spring beans."
    ],
  },
  {
    id: 21,
    question: ["21. What is the use of the `static` keyword in Java?"],
    answer: [
      "It allows methods or variables to belong to the class rather than instances."
    ],
  },
  {
    id: 22,
    question: ["22. What is dependency injection in Spring?"],
    answer: [
      "It's a design pattern that allows objects to be injected rather than created inside a class."
    ],
  },
  {
    id: 23,
    question: ["23. What is the difference between GET and POST methods?"],
    answer: [
      "GET requests data and shows parameters in the URL; POST sends data securely in the request body."
    ],
  },
  {
    id: 24,
    question: ["24. What is a servlet in Java?"],
    answer: [
      "A servlet is a Java class used to handle HTTP requests and generate responses in web applications."
    ],
  },
  {
    id: 25,
    question: ["25. What is JSP?"],
    answer: [
      "JSP (JavaServer Pages) is used to create dynamic web pages using HTML and Java code."
    ],
  },
  {
    id: 26,
    question: ["26. What is polymorphism in Java?"],
    answer: [
      "Polymorphism allows objects to take many forms, typically through method overriding or overloading."
    ],
  },
  {
    id: 27,
    question: ["27. What is encapsulation?"],
    answer: [
      "Encapsulation hides the internal state of an object and only exposes behavior via public methods."
    ],
  },
  {
    id: 28,
    question: ["28. What is inheritance in Java?"],
    answer: [
      "Inheritance allows one class to acquire fields and methods of another class."
    ],
  },
  {
    id: 29,
    question: ["29. What are the types of exceptions in Java?"],
    answer: [
      "Checked exceptions must be handled, while unchecked exceptions occur at runtime."
    ],
  },
  {
    id: 30,
    question: ["30. What is a constructor in Java?"],
    answer: [
      "A constructor initializes an object when it's created and has the same name as the class."
    ],
  },
  {
    id: 31,
    question: ["31. What is the use of the `this` keyword?"],
    answer: [
      "`this` refers to the current instance of the class and is used to avoid naming conflicts."
    ],
  },
  {
    id: 32,
    question: ["32. What is the difference between `==` and `equals()`?"],
    answer: [
      "`==` compares references, while `equals()` compares object content."
    ],
  },
  {
    id: 33,
    question: ["33. What is multithreading?"],
    answer: [
      "Multithreading allows concurrent execution of two or more threads for better performance."
    ],
  },
  {
    id: 34,
    question: ["34. What is the difference between an abstract class and an interface?"],
    answer: [
      "An abstract class can have method bodies, while interfaces can only declare methods (Java 8+ allows default)."
    ],
  },
  {
    id: 35,
    question: ["35. What is a build tool like Maven used for?"],
    answer: [
      "Maven automates project builds, dependency management, and packaging of Java applications."
    ],
  },
  {
    id: 36,
    question: ["36. What is a package in Java?"],
    answer: [
      "A package organizes related classes and interfaces into namespaces."
    ],
  },
  {
    id: 37,
    question: ["37. What are lambda expressions?"],
    answer: [
      "Lambda expressions provide a concise way to represent functional interfaces in Java."
    ],
  },
  {
    id: 38,
    question: ["38. What is a stream in Java 8?"],
    answer: [
      "Streams allow functional-style operations on sequences of data like map, filter, and reduce."
    ],
  },
  {
    id: 39,
    question: ["39. What is the `super` keyword in Java?"],
    answer: [
      "`super` refers to the parent class and is used to access parent class members."
    ],
  },
  {
    id: 40,
    question: ["40. What are design patterns?"],
    answer: [
      "Design patterns are standard solutions to common software design problems."
    ],
  },
  {
    id: 41,
    question: ["41. What is the singleton pattern?"],
    answer: [
      "Singleton ensures a class has only one instance and provides a global point of access to it."
    ],
  },
  {
    id: 42,
    question: ["42. What is a DTO?"],
    answer: [
      "A Data Transfer Object is used to transfer data between layers in an application."
    ],
  },
  {
    id: 43,
    question: ["43. What is JSON?"],
    answer: [
      "JSON (JavaScript Object Notation) is a lightweight format for storing and exchanging data."
    ],
  },
  {
    id: 44,
    question: ["44. What is CORS?"],
    answer: [
      "CORS (Cross-Origin Resource Sharing) is a security feature that controls access between domains."
    ],
  },
  {
    id: 45,
    question: ["45. What is the use of `try-catch-finally` in Java?"],
    answer: [
      "It's used for handling exceptions, ensuring cleanup code runs with `finally`."
    ],
  },
  {
    id: 46,
    question: ["46. What is a session in web applications?"],
    answer: [
      "A session stores user data across multiple HTTP requests during a user’s visit."
    ],
  },
  {
    id: 47,
    question: ["47. What is token-based authentication?"],
    answer: [
      "It uses a token (like JWT) to authenticate users without storing session on the server."
    ],
  },
  {
    id: 48,
    question: ["48. What is the difference between SQL and NoSQL?"],
    answer: [
      "SQL databases are relational and use structured schemas; NoSQL is flexible and schema-less."
    ],
  },
  {
    id: 49,
    question: ["49. What is continuous integration?"],
    answer: [
      "CI is the practice of merging code changes frequently and automatically testing them."
    ],
  },
  {
    id: 50,
    question: ["50. What tools are used for version control?"],
    answer: [
      "Git is the most popular tool for version control; platforms include GitHub and GitLab."
    ],
  }
];
export default function Java  ()  {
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
  

