import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";
export const metadata = {
  title: "Cyber Security Interview Questions and Answers",
  description:
    "Get ready for Cyber Security roles with important interview questions and detailed answers on networks, threats, and defense.",
};
const interviewques= [
  {
    number: 1,
    id: 1,
    question: ["1. What is cyber security?"],
    answer: [
      "Cyber security refers to the practice of protecting systems, networks, and data from digital attacks, theft, or damage."
    ]
  },
  {
    number: 2,
    id: 2,
    question: ["2. What is the difference between a threat, vulnerability, and risk?"],
    answer: [
      "• Threat: Potential cause of an unwanted incident.",
      "• Vulnerability: A weakness in the system.",
      "• Risk: The potential for loss or damage when a threat exploits a vulnerability."
    ]
  },
  {
    number: 3,
    id: 3,
    question: ["3. What is the CIA triad?"],
    answer: [
      "CIA stands for Confidentiality, Integrity, and Availability, the core principles of cyber security."
    ]
  },
  {
    number: 4,
    id: 4,
    question: ["4. What is a firewall?"],
    answer: [
      "A firewall is a security device that monitors and filters incoming and outgoing network traffic based on security rules."
    ]
  },
  {
    number: 5,
    id: 5,
    question: ["5. What is an IDS and how is it different from IPS?"],
    answer: [
      "IDS (Intrusion Detection System) monitors traffic for suspicious activity, while IPS (Intrusion Prevention System) actively blocks threats."
    ]
  },
  {
    number: 6,
    id: 6,
    question: ["6. Name some common cyber security tools."],
    answer: [
      "Wireshark, Nmap, Nessus, Metasploit, Burp Suite, and Snort are popular tools for scanning, testing, and analyzing vulnerabilities."
    ]
  },
  {
    number: 7,
    id: 7,
    question: ["7. What is penetration testing?"],
    answer: [
      "Penetration testing is a simulated cyberattack used to identify vulnerabilities in a system or application."
    ]
  },
  {
    number: 8,
    id: 8,
    question: ["8. What is the difference between black hat, white hat, and grey hat hackers?"],
    answer: [
      "• Black hat: Malicious hackers.",
      "• White hat: Ethical hackers.",
      "• Grey hat: Hackers who break the rules but without malicious intent."
    ]
  },
  {
    number: 9,
    id: 9,
    question: ["9. What is encryption?"],
    answer: [
      "Encryption converts data into a coded format to prevent unauthorized access during transmission or storage."
    ]
  },
  {
    number: 10,
    id: 10,
    question: ["10. What’s the difference between symmetric and asymmetric encryption?"],
    answer: [
      "• Symmetric: Same key for encryption/decryption.",
      "• Asymmetric: Uses a public and private key pair."
    ]
  },
  {
    number: 11,
    id: 11,
    question: ["11. What is a phishing attack?"],
    answer: [
      "Phishing is a fraudulent attempt to obtain sensitive information by disguising as a trustworthy entity via email or message."
    ]
  },
  {
    number: 12,
    id: 12,
    question: ["12. What is malware?"],
    answer: [
      "Malware is malicious software designed to harm or exploit systems. Types include viruses, worms, Trojans, ransomware, etc."
    ]
  },
  {
    number: 13,
    id: 13,
    question: ["13. What is ransomware?"],
    answer: [
      "Ransomware encrypts a victim’s files and demands payment for the decryption key."
    ]
  },
  {
    number: 14,
    id: 14,
    question: ["14. What is a DDoS attack?"],
    answer: [
      "Distributed Denial of Service (DDoS) overwhelms a server or network with excessive traffic, causing it to crash or become unavailable."
    ]
  },
  {
    number: 15,
    id: 15,
    question: ["15. What is SQL Injection?"],
    answer: [
      "SQL Injection is a code injection technique that allows attackers to manipulate backend databases via web input fields."
    ]
  },
  {
    number: 16,
    id: 16,
    question: ["16. What is multi-factor authentication (MFA)?"],
    answer: [
      "MFA is a security process that requires two or more verification methods to access a resource."
    ]
  },
  {
    number: 17,
    id: 17,
    question: ["17. What is least privilege principle?"],
    answer: [
      "It means giving users only the access necessary to perform their job functions, reducing risk."
    ]
  },
  {
    number: 18,
    id: 18,
    question: ["18. What is patch management?"],
    answer: [
      "Patch management is the process of updating software to fix vulnerabilities and improve performance or security."
    ]
  },
  {
    number: 19,
    id: 19,
    question: ["19. What is a VPN and how does it work?"],
    answer: [
      "A Virtual Private Network (VPN) encrypts internet traffic and masks the user’s IP address, enhancing privacy and security."
    ]
  },
  {
    number: 20,
    id: 20,
    question: ["20. What is a security policy?"],
    answer: [
      "A security policy is a set of rules and practices that regulate how an organization protects its assets."
    ]
  },
  {
    number: 21,
    id: 21,
    question: ["21. What are the steps in incident response?"],
    answer: [
      "Preparation, Identification, Containment, Eradication, Recovery, and Lessons Learned."
    ]
  },
  {
    number: 22,
    id: 22,
    question: ["22. What is the first thing you do after detecting a breach?"],
    answer: [
      "Immediately contain the breach to prevent further damage, then start investigating the source."
    ]
  },
  {
    number: 23,
    id: 23,
    question: ["23. How do you perform a root cause analysis?"],
    answer: [
      "By collecting evidence, analyzing logs, and tracing attack paths to find the origin of an incident."
    ]
  },
  {
    number: 24,
    id: 24,
    question: ["24. What is a SIEM system?"],
    answer: [
      "Security Information and Event Management (SIEM) aggregates and analyzes activity from various resources to detect threats."
    ]
  },
  {
    number: 25,
    id: 25,
    question: ["25. What is log monitoring and why is it important?"],
    answer: [
      "Log monitoring tracks system logs to identify suspicious activity, helping detect threats early."
    ]
  },
  {
    number: 26,
    id: 26,
    question: ["26. How do you stay updated on cyber security trends?"],
    answer: [
      "Through blogs, newsletters, forums (like Reddit, Stack Overflow), and certifications such as CEH or CompTIA Security+."
    ]
  },
  {
    number: 27,
    id: 27,
    question: ["27. How would you explain cyber security to a non-technical person?"],
    answer: [
      "Cyber security is like locking your house digitally—protecting your data and devices from online threats."
    ]
  },
  {
    number: 28,
    id: 28,
    question: ["28. Describe a time you handled a cyber security issue."],
    answer: [
      "Example: Found an open port on a web server and coordinated with the network team to close it and document the fix."
    ]
  },
  {
    number: 29,
    id: 29,
    question: ["29. What do you do when a user reports a suspicious email?"],
    answer: [
      "Analyze the email headers and links, quarantine the message, and inform the user not to click on it."
    ]
  },
  {
    number: 30,
    id: 30,
    question: ["30. How do you prioritize security tasks?"],
    answer: [
      "By assessing risk severity, impact on operations, and likelihood of exploitation."
    ]
  },
  {
    number: 31,
    id: 31,
    question: ["31. What is GDPR?"],
    answer: [
      "The General Data Protection Regulation is a European law that governs how personal data must be protected and processed."
    ]
  },
  {
    number: 32,
    id: 32,
    question: ["32. What is ISO 27001?"],
    answer: [
      "It is an international standard for managing information security and risk through an Information Security Management System (ISMS)."
    ]
  },
  {
    number: 33,
    id: 33,
    question: ["33. What are security audits?"],
    answer: [
      "Audits assess an organization’s security posture to identify gaps and verify compliance with standards."
    ]
  },
  {
    number: 34,
    id: 34,
    question: ["34. What is a risk assessment?"],
    answer: [
      "It’s the process of identifying, analyzing, and evaluating risks to reduce the impact of cyber threats."
    ]
  },
  {
    number: 35,
    id: 35,
    question: ["35. What is data classification?"],
    answer: [
      "It involves categorizing data based on sensitivity (public, internal, confidential, etc.) to apply appropriate protection."
    ]
  },
  {
    number: 36,
    id: 36,
    question: ["36. What is secure coding?"],
    answer: [
      "Writing code with security best practices to avoid vulnerabilities like XSS, SQL injection, etc."
    ]
  },
  {
    number: 37,
    id: 37,
    question: ["37. What is XSS (Cross-Site Scripting)?"],
    answer: [
      "XSS allows attackers to inject malicious scripts into websites viewed by other users."
    ]
  },
  {
    number: 38,
    id: 38,
    question: ["38. What is CSRF (Cross-Site Request Forgery)?"],
    answer: [
      "It tricks users into performing unwanted actions on a web application where they’re authenticated."
    ]
  },
  {
    number: 39,
    id: 39,
    question: ["39. What are common cloud security risks?"],
    answer: [
      "Misconfigured storage, weak authentication, data breaches, and lack of encryption are common issues."
    ]
  },
  {
    number: 40,
    id: 40,
    question: ["40. How do you secure APIs?"],
    answer: [
      "Use authentication (OAuth, API keys), rate limiting, encryption (HTTPS), and input validation."
    ]
  },
  {
    number: 41,
    id: 41,
    question: ["41. If a server is infected with malware, what steps would you take?"],
    answer: [
      "Isolate the server, analyze the malware, remove it, restore from backup, and update security patches."
    ]
  },
  {
    number: 42,
    id: 42,
    question: ["42. A user clicked on a phishing link—what should you do?"],
    answer: [
      "Disconnect the device, reset passwords, check for malware, and educate the user on phishing."
    ]
  },
  {
    number: 43,
    id: 43,
    question: ["43. How would you secure a new application?"],
    answer: [
      "By conducting threat modeling, applying secure coding practices, performing regular testing, and using security tools."
    ]
  },
  {
    number: 44,
    id: 44,
    question: ["44. How do you detect insider threats?"],
    answer: [
      "Monitor unusual behavior like login times, data access patterns, and use of unauthorized tools."
    ]
  },
  {
    number: 45,
    id: 45,
    question: ["45. How do you respond to a zero-day vulnerability?"],
    answer: [
      "Apply vendor patches if available, isolate affected systems, implement workarounds, and monitor for exploitation."
    ]
  },
  {
    number: 46,
    id: 46,
    question: ["46. What certifications have you pursued or plan to pursue?"],
    answer: [
      "CompTIA Security+, CEH, CISSP, or OSCP—depending on your area of interest and experience."
    ]
  },
  {
    number: 47,
    id: 47,
    question: ["47. What’s the most interesting cyber security issue you’ve read about recently?"],
    answer: [
      "Example: SolarWinds supply chain attack or MOVEit breach—shows awareness of real-world threats."
    ]
  },
  {
    number: 48,
    id: 48,
    question: ["48. Why do you want a career in cyber security?"],
    answer: [
      "It’s a fast-growing, dynamic field with opportunities to protect people and organizations from real threats."
    ]
  },
  {
    number: 49,
    id: 49,
    question: ["49. What skills are most important in cyber security?"],
    answer: [
      "Analytical thinking, attention to detail, problem-solving, and knowledge of networks and systems."
    ]
  },
  {
    number: 50,
    id: 50,
    question: ["50. Where do you see yourself in the next 2–3 years?"],
    answer: [
      "Gaining deeper hands-on experience, achieving a professional certification, and contributing to incident response or threat analysis."
    ]
  }
];
export default function cyberSecurity () {
  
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
    
