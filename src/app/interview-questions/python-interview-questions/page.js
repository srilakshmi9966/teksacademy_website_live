import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";

export const metadata = {
  title: "Top Python Interview Questions and Answers",
  description:
    "Prepare for your Python interview with top questions and expert answers. Get detailed explanations and tips for both beginners and advanced learners.",
};
const interviewques = [
  {
    id: 1,
    question: ["1. What is Full Stack Python Development?"],
    answer: [
      "Full Stack Python Development refers to building both the frontend and backend of a web application using Python. The backend typically involves Django or Flask for handling server-side logic and REST APIs, while the frontend uses HTML, CSS, JavaScript, and frameworks like React or Angular. The database can be SQL-based (PostgreSQL, MySQL) or NoSQL-based (MongoDB). Full Stack developers also use tools like Docker, Git, and cloud platforms for deployment."
    ]
  },
  {
    id: 2,
    question: ["2. What are the key features of Python that make it suitable for full-stack development?"],
    answer: [
      "Python is popular for full-stack development because it is easy to read, dynamically typed, and has a vast ecosystem of libraries. It supports multiple paradigms, including object-oriented and functional programming. Python frameworks like Django and Flask simplify backend development, while libraries like Pandas and NumPy help with data handling. Python's extensive support for web scraping, automation, and AI/ML integration makes it a versatile choice for full-stack applications."
    ]
  },
  {
    id: 3,
    question: ["3. What is Django, and why is it used in full-stack development?"],
    answer: [
      "Django is a high-level Python web framework designed for rapid development and scalability. It follows the Model-View-Template (MVT) architecture, which separates data handling, business logic, and presentation layers. Django provides built-in features like authentication, database ORM, and security protections against SQL injection and CSRF attacks. It is preferred for full-stack development because it speeds up the development process and enforces best practices."
    ]
  },
  {
    id: 4,
    question: ["4. What is Flask, and how does it compare to Django?"],
    answer: [
      "Flask is a lightweight Python web framework that provides the flexibility to build web applications with minimal setup. Unlike Django, which is a batteries-included framework, Flask follows a micro-framework approach, requiring developers to add components like authentication and database handling manually. Flask is better suited for small applications and microservices, while Django is preferred for larger, enterprise-level projects with built-in functionality."
    ]
  },
  {
    id: 5,
    question: ["5. How do Django and Flask handle database interactions?"],
    answer: [
      "Both Django and Flask support database interactions but use different approaches. Django comes with an Object-Relational Mapping (ORM) system called Django ORM, which allows developers to interact with databases using Python instead of SQL. Flask, being minimalistic, does not have a built-in ORM but commonly uses SQLAlchemy, a third-party ORM library. Both frameworks support relational databases like PostgreSQL and MySQL, as well as NoSQL options like MongoDB."
    ]
  },
  {
    id: 6,
    question: ["6. What is a REST API, and how do you create one using Django or Flask?"],
    answer: [
      "A REST API (Representational State Transfer) allows communication between client and server using HTTP methods like GET, POST, PUT, and DELETE. In Django, REST APIs are built using Django REST Framework (DRF), while in Flask, they are built using Flask-RESTful or plain Flask routes."
    ]
  },
  {
    id: 7,
    question: ["7. How does authentication work in Django and Flask?"],
    answer: [
      "Authentication ensures that only authorized users can access certain parts of a web application. Django has built-in authentication with user management, password hashing, and session handling. Flask, on the other hand, requires third-party libraries like Flask-Login or JWT (JSON Web Token) for authentication."
    ]
  },
  {
    id: 8,
    question: ["8. What is the difference between SQL and NoSQL databases, and when should you use each?"],
    answer: [
      "SQL databases (like PostgreSQL and MySQL) store structured data in tables with predefined schemas. They are best for applications requiring complex queries and strong data integrity. NoSQL databases (like MongoDB) store data in flexible formats like JSON and are better suited for applications with rapidly changing data structures or large-scale distributed systems. For example, a banking application would use SQL for data consistency, while a real-time chat application might use NoSQL for scalability."
    ]
  },
  {
    id: 9,
    question: ["9. How do you deploy a Full Stack Python application?"],
    answer: [
      "Deploying a Full Stack Python application involves setting up the backend, frontend, database, and server. Common steps include:",
      "Choosing a Server: Use Gunicorn or uWSGI for Django/Flask.",
      "Using a Web Server: Nginx or Apache for reverse proxying.",
      "Containerization: Use Docker to package the app and dependencies.",
      "Cloud Deployment: Use AWS, Heroku, or DigitalOcean.",
      "CI/CD Integration: Use GitHub Actions or Jenkins for automated deployment."
    ]
  },
  {
    id: 10,
    question: ["10. What is Docker, and how does it help in Full Stack Python development?"],
    answer: [
      "Docker is a containerization tool that helps package a Python application with all its dependencies, ensuring consistency across development, testing, and production."
    ]
  },
  // Python Interview Questions from 11 to 50
  {
    id: 11,
    question: ["11. What is Python?"],
    answer: ["Python is a high-level, interpreted programming language known for its simplicity and readability."]
  },
  {
    id: 12,
    question: ["12. What are Python’s key features?"],
    answer: ["Python is dynamically typed, interpreted, open-source, and supports object-oriented and functional programming."]
  },
  {
    id: 13,
    question: ["13. What is PEP 8?"],
    answer: ["PEP 8 is the official style guide for writing readable Python code."]
  },
  {
    id: 14,
    question: ["14. What are Python’s data types?"],
    answer: ["Common data types include int, float, str, list, tuple, dict, and set."]
  },
  {
    id: 15,
    question: ["15. What is the difference between list and tuple?"],
    answer: ["Lists are mutable and tuples are immutable collections in Python."]
  },
  {
    id: 16,
    question: ["16. What is a dictionary in Python?"],
    answer: ["A dictionary stores key-value pairs and is mutable and unordered."]
  },
  {
    id: 17,
    question: ["17. What are Python functions?"],
    answer: ["Functions are blocks of reusable code defined using the `def` keyword."]
  },
  {
    id: 18,
    question: ["18. What is a lambda function?"],
    answer: ["Lambda is an anonymous function defined using the `lambda` keyword for short tasks."]
  },
  {
    id: 19,
    question: ["19. What is the use of `self` in Python?"],
    answer: ["`self` refers to the current instance of the class and is used in class methods."]
  },
  {
    id: 20,
    question: ["20. What is inheritance in Python?"],
    answer: ["Inheritance allows a class to derive properties and methods from another class."]
  },
  {
    id: 21,
    question: ["21. What is the difference between `is` and `==`?"],
    answer: ["`is` checks identity, while `==` checks value equality of objects."]
  },
  {
    id: 22,
    question: ["22. What are Python modules?"],
    answer: ["Modules are files containing Python code that can be imported and reused."]
  },
  {
    id: 23,
    question: ["23. What is a package in Python?"],
    answer: ["A package is a directory with an `__init__.py` file that contains multiple modules."]
  },
  {
    id: 24,
    question: ["24. What is virtualenv?"],
    answer: ["virtualenv creates isolated Python environments to manage project dependencies."]
  },
  {
    id: 25,
    question: ["25. What is pip?"],
    answer: ["pip is the package installer for Python used to install and manage libraries."]
  },
  {
    id: 26,
    question: ["26. What is Flask?"],
    answer: ["Flask is a lightweight Python web framework for building web applications quickly."]
  },
  {
    id: 27,
    question: ["27. What is Django?"],
    answer: ["Django is a high-level Python web framework that encourages rapid development and clean design."]
  },
  {
    id: 28,
    question: ["28. What is ORM in Django?"],
    answer: ["ORM maps database tables to Python classes and allows querying using Python code."]
  },
  {
    id: 29,
    question: ["29. What is a view in Django?"],
    answer: ["A view function handles HTTP requests and returns HTTP responses in Django."]
  },
  {
    id: 30,
    question: ["30. What is a template in Django?"],
    answer: ["Templates are HTML files with placeholders used to display dynamic data."]
  },
  {
    id: 31,
    question: ["31. What is a REST API?"],
    answer: ["REST API allows applications to communicate over HTTP using methods like GET and POST."]
  },
  {
    id: 32,
    question: ["32. What is JSON?"],
    answer: ["JSON (JavaScript Object Notation) is a format used for data exchange between client and server."]
  },
  {
    id: 33,
    question: ["33. What is AJAX?"],
    answer: ["AJAX allows asynchronous requests to the server without reloading the web page."]
  },
  {
    id: 34,
    question: ["34. What is the use of `__init__.py`?"],
    answer: ["`__init__.py` makes a directory a Python package and initializes the package."]
  },
  {
    id: 35,
    question: ["35. What are Python decorators?"],
    answer: ["Decorators are functions that modify the behavior of other functions or methods."]
  },
  {
    id: 36,
    question: ["36. What is exception handling in Python?"],
    answer: ["Exception handling uses try-except blocks to catch and handle errors gracefully."]
  },
  {
    id: 37,
    question: ["37. What is the difference between deep copy and shallow copy?"],
    answer: ["Shallow copy copies references, while deep copy copies objects recursively."]
  },
  {
    id: 38,
    question: ["38. What is multithreading?"],
    answer: ["Multithreading runs multiple threads concurrently to perform tasks in parallel."]
  },
  {
    id: 39,
    question: ["39. What is the GIL in Python?"],
    answer: ["GIL (Global Interpreter Lock) allows only one thread to execute at a time in CPython."]
  },
  {
    id: 40,
    question: ["40. What is a generator in Python?"],
    answer: ["Generators are iterators that yield items one at a time using the `yield` keyword."]
  },
  {
    id: 41,
    question: ["41. What are list comprehensions?"],
    answer: ["List comprehensions provide a concise way to create lists using loops and conditions."]
  },
  {
    id: 42,
    question: ["42. What is unit testing in Python?"],
    answer: ["Unit testing checks individual components of code using the unittest module."]
  },
  {
    id: 43,
    question: ["43. What is the difference between `range()` and `xrange()`?"],
    answer: ["`range()` returns a list; `xrange()` returns a generator (Python 2 only)."]
  },
  {
    id: 44,
    question: ["44. What is a middleware in Django?"],
    answer: ["Middleware is a layer that processes requests/responses globally before views."]
  },
  {
    id: 45,
    question: ["45. What is a session in web development?"],
    answer: ["A session stores user data across requests during a user's interaction with a site."]
  },
  {
    id: 46,
    question: ["46. What is CSRF in Django?"],
    answer: ["CSRF (Cross-Site Request Forgery) is a security threat; Django uses tokens to prevent it."]
  },
  {
    id: 47,
    question: ["47. What is the `with` statement used for?"],
    answer: ["The `with` statement simplifies resource management, like file handling."]
  },
  {
    id: 48,
    question: ["48. What is serialization?"],
    answer: ["Serialization converts Python objects to JSON or other formats for storage or transmission."]
  },
  {
    id: 49,
    question: ["49. What is a Docker container?"],
    answer: ["A Docker container packages code and dependencies into a single unit for deployment."]
  },
  {
    id: 50,
    question: ["50. What is continuous integration?"],
    answer: ["CI automates code testing and merging to improve software quality and delivery speed."]
  }
];

export default function Python  ()  {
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

