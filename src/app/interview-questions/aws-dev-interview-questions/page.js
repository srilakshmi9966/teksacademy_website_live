import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";

export const metadata = {
  title: "Top AWS DevOps Interview Questions and Answers",
  description:
    "Prepare your AWS DevOps interview with essential questions and expert answers. Get detailed explanations and tips to help you land your dream AWS DevOps role.",
};
const interviewques = [
  {
    number: 1,
    id: 1,
    question: ["1. What is AWS, and why is it widely used in DevOps?"],
    answer: [
      "AWS (Amazon Web Services) is a cloud computing platform offering scalable infrastructure, storage, databases, and networking.",
      "It is widely used in DevOps for automation, CI/CD, and efficient deployment.",
      "Key services include EC2 (virtual servers), S3 (storage), Lambda (serverless), and RDS (managed databases).",
      "Its pay-as-you-go model and global reach make it ideal for high-availability deployments."
    ]
  },
  {
    number: 2,
    id: 2,
    question: ["2. What is DevOps, and how does it improve software development?"],
    answer: [
      "DevOps combines Development and Operations to automate and streamline the software development lifecycle.",
      "It promotes collaboration between dev and IT teams through continuous integration, deployment, and monitoring.",
      "Tools like Jenkins, Docker, Kubernetes, and AWS services enhance quality, reduce time to market, and increase system reliability."
    ]
  },
  {
    number: 3,
    id: 3,
    question: ["3. What is Infrastructure as Code (IaC), and how does it help in AWS?"],
    answer: [
      "IaC is the practice of managing infrastructure through code for automation and consistency.",
      "In AWS, tools like CloudFormation and Terraform define infrastructure using declarative syntax.",
      "IaC enables version control, reduces errors, and allows reproducible environments across stages."
    ]
  },
  {
    number: 4,
    id: 4,
    question: ["4. What is CI/CD, and which AWS services support it?"],
    answer: [
      "CI/CD automates the integration, testing, and deployment of code.",
      "CI: Code is tested and merged using AWS CodeCommit and CodeBuild.",
      "CD: Code is deployed using AWS CodeDeploy and CodePipeline.",
      "These tools improve deployment speed, reduce errors, and ensure consistency."
    ]
  },
  {
    number: 5,
    id: 5,
    question: ["5. What is Docker, and how does it help in DevOps?"],
    answer: [
      "Docker is a containerization tool that packages apps and dependencies into isolated environments.",
      "It enables consistent behavior across development, testing, and production stages.",
      "AWS services like ECS and EKS manage Docker containers for scalable deployments."
    ]
  },
  {
    number: 6,
    id: 6,
    question: ["6. What is Kubernetes, and how does AWS support it?"],
    answer: [
      "Kubernetes is a container orchestration platform that manages containerized applications.",
      "It automates load balancing, scaling, and rolling updates.",
      "AWS supports Kubernetes via Amazon EKS, a managed service that simplifies deployment and integrates with AWS services."
    ]
  },
  {
    number: 7,
    id: 7,
    question: ["7. What is Amazon EC2, and how do you scale it in AWS?"],
    answer: [
      "Amazon EC2 provides virtual servers to run applications on AWS.",
      "Scaling methods include:",
      "Auto Scaling Groups (ASG) to automatically adjust capacity.",
      "Elastic Load Balancer (ELB) to distribute traffic.",
      "Spot and Reserved Instances for cost-effective scaling."
    ]
  },
  {
    number: 8,
    id: 8,
    question: ["8. What is Terraform, and how does it differ from AWS CloudFormation?"],
    answer: [
      "Terraform is an open-source IaC tool that supports multiple cloud providers.",
      "CloudFormation is AWS-native and deeply integrated with AWS services.",
      "Terraform is preferred for multi-cloud environments, while CloudFormation is ideal for AWS-specific deployments."
    ]
  },
  {
    number: 9,
    id: 9,
    question: ["9. What is AWS Lambda, and how does it fit into DevOps?"],
    answer: [
      "AWS Lambda is a serverless compute service that runs code in response to events without managing servers.",
      "It is used for automation, real-time data processing, and monitoring.",
      "It supports event-driven architecture, auto-scaling, and is cost-efficient as you pay per execution."
    ]
  },
  {
    number: 10,
    id: 10,
    question: ["10. What is monitoring in DevOps, and which AWS services are used for it?"],
    answer: [
      "Monitoring ensures systems run reliably by tracking performance and errors.",
      "AWS monitoring tools include:",
      "Amazon CloudWatch for metrics, logs, and events.",
      "AWS X-Ray for tracing and debugging applications.",
      "AWS Config for compliance and resource tracking."
    ]
  },
  {
    number: 11,
    id: 11,
    question: ["11. What is AWS?"],
    answer: ["Amazon Web Services (AWS) is a cloud platform that provides compute, storage, and other services."]
  },
  {
    number: 12,
    id: 12,
    question: ["12. What are the key services in AWS?"],
    answer: ["Key services include EC2, S3, RDS, Lambda, VPC, IAM, and CloudWatch."]
  },
  {
    number: 13,
    id: 13,
    question: ["13. What is EC2?"],
    answer: ["EC2 (Elastic Compute Cloud) provides scalable virtual servers in the AWS cloud."]
  },
  {
    number: 14,
    id: 14,
    question: ["14. What is S3?"],
    answer: ["S3 (Simple Storage Service) is an object storage service for storing and retrieving any amount of data."]
  },
  {
    number: 15,
    id: 15,
    question: ["15. What is IAM in AWS?"],
    answer: ["IAM (Identity and Access Management) is used to manage users, roles, and permissions securely."]
  },
  {
    number: 16,
    id: 16,
    question: ["16. What is an AWS VPC?"],
    answer: ["VPC (Virtual Private Cloud) allows you to launch AWS resources in a logically isolated network."]
  },
  {
    number: 17,
    id: 17,
    question: ["17. What is Elastic Load Balancer (ELB)?"],
    answer: ["ELB distributes incoming traffic across multiple targets like EC2 instances."]
  },
  {
    number: 18,
    id: 18,
    question: ["18. What is Auto Scaling?"],
    answer: ["Auto Scaling automatically adjusts the number of EC2 instances based on traffic or load."]
  },
  {
    number: 19,
    id: 19,
    question: ["19. What is AWS Lambda?"],
    answer: ["Lambda is a serverless compute service that runs code in response to events without managing servers."]
  },
  {
    number: 20,
    id: 20,
    question: ["20. What is RDS?"],
    answer: ["RDS (Relational Database Service) is a managed service for relational databases like MySQL and PostgreSQL."]
  },
  {
    number: 21,
    id: 21,
    question: ["21. What is Route 53?"],
    answer: ["Route 53 is AWS's scalable DNS and domain name registration service."]
  },
  {
    number: 22,
    id: 22,
    question: ["22. What is CloudFront?"],
    answer: ["CloudFront is a CDN that delivers content with low latency using edge locations."]
  },
  {
    number: 23,
    id: 23,
    question: ["23. What is CloudWatch?"],
    answer: ["CloudWatch monitors AWS resources and applications in real time using logs and metrics."]
  },
  {
    number: 24,
    id: 24,
    question: ["24. What is the use of SNS?"],
    answer: ["SNS (Simple Notification Service) is used to send messages and alerts to users or systems."]
  },
  {
    number: 25,
    id: 25,
    question: ["25. What is DevOps?"],
    answer: ["DevOps is a set of practices that integrates development and operations for faster delivery."]
  },
  {
    number: 26,
    id: 26,
    question: ["26. What are the key principles of DevOps?"],
    answer: ["Key principles include automation, collaboration, CI/CD, and continuous feedback."]
  },
  {
    number: 27,
    id: 27,
    question: ["27. What is CI/CD?"],
    answer: ["CI/CD automates integration and delivery of code using pipelines for fast, reliable deployments."]
  },
  {
    number: 28,
    id: 28,
    question: ["28. What is Jenkins?"],
    answer: ["Jenkins is an open-source automation server used to build and deploy software continuously."]
  },
  {
    number: 29,
    id: 29,
    question: ["29. What is Docker?"],
    answer: ["Docker is a containerization platform that packages applications with dependencies into containers."]
  },
  {
    number: 30,
    id: 30,
    question: ["30. What is a Dockerfile?"],
    answer: ["A Dockerfile is a script that contains instructions to build a Docker image."]
  },
  {
    number: 31,
    id: 31,
    question: ["31. What is Kubernetes?"],
    answer: ["Kubernetes is an orchestration platform for managing containerized applications at scale."]
  },
  {
    number: 32,
    id: 32,
    question: ["32. What is a Pod in Kubernetes?"],
    answer: ["A Pod is the smallest deployable unit in Kubernetes that holds one or more containers."]
  },
  {
    number: 33,
    id: 33,
    question: ["33. What is Helm in Kubernetes?"],
    answer: ["Helm is a package manager for Kubernetes that simplifies application deployment."]
  },
  {
    number: 34,
    id: 34,
    question: ["34. What is Ansible?"],
    answer: ["Ansible is an automation tool used for configuration management, application deployment, and provisioning."]
  },
  {
    number: 35,
    id: 35,
    question: ["35. What is Terraform?"],
    answer: ["Terraform is an infrastructure as code tool used to provision and manage cloud infrastructure."]
  },
  {
    number: 36,
    id: 36,
    question: ["36. What is Infrastructure as Code (IaC)?"],
    answer: ["IaC automates infrastructure provisioning using code instead of manual processes."]
  },
  {
    number: 37,
    id: 37,
    question: ["37. What is Git?"],
    answer: ["Git is a version control system that tracks changes in source code during development."]
  },
  {
    number: 38,
    id: 38,
    question: ["38. What is a Git branch?"],
    answer: ["A Git branch allows parallel development by isolating code changes from the main branch."]
  },
  {
    number: 39,
    id: 39,
    question: ["39. What is a pull request?"],
    answer: ["A pull request proposes code changes to be reviewed and merged into the main branch."]
  },
  {
    number: 40,
    id: 40,
    question: ["40. What is Blue-Green Deployment?"],
    answer: ["Blue-Green Deployment reduces downtime by switching traffic between two identical environments."]
  },
  {
    number: 41,
    id: 41,
    question: ["41. What is Canary Deployment?"],
    answer: ["Canary Deployment gradually rolls out changes to a small subset of users before full deployment."]
  },
  {
    number: 42,
    id: 42,
    question: ["42. What is monitoring in DevOps?"],
    answer: ["Monitoring involves tracking the health and performance of applications and infrastructure."]
  },
  {
    number: 43,
    id: 43,
    question: ["43. What is logging in DevOps?"],
    answer: ["Logging collects and stores application logs for debugging and analysis."]
  },
  {
    number: 44,
    id: 44,
    question: ["44. What is the difference between DevOps and Agile?"],
    answer: ["Agile focuses on software development; DevOps combines development with operations for full delivery."]
  },
  {
    number: 45,
    id: 45,
    question: ["45. What are artifacts in CI/CD?"],
    answer: ["Artifacts are compiled code or build outputs that are deployed to environments."]
  },
  {
    number: 46,
    id: 46,
    question: ["46. What is a pipeline in DevOps?"],
    answer: ["A pipeline is a set of automated processes that move code through build, test, and deploy stages."]
  },
  {
    number: 47,
    id: 47,
    question: ["47. What is a build tool?"],
    answer: ["A build tool compiles source code into binaries and manages dependencies (e.g., Maven, Gradle)."]
  },
  {
    number: 48,
    id: 48,
    question: ["48. What is a configuration management tool?"],
    answer: ["It automates the setup and maintenance of software environments (e.g., Chef, Puppet)."]
  },
  {
    number: 49,
    id: 49,
    question: ["49. What is rollback in DevOps?"],
    answer: ["Rollback means reverting a deployment to a previous stable state if issues occur."]
  },
  {
    number: 50,
    id: 50,
    question: ["50. What is high availability?"],
    answer: ["High availability ensures systems remain accessible and operational even during failures."]
  }
];

export default function AwsDev  ()  {
  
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

