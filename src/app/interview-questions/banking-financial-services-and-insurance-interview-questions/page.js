import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";

// export const metadata = {
//   title: "Learn Key Concepts of Banking, Securities, Mutual Funds, & Digital Banking ",
//   description:
//     "Prepare your AWS DevOps interview with essential questions and expert answers. Get detailed explanations and tips to help you land your dream AWS DevOps role.",
// };
const interviewques = [
  {
    number: 1,
    id: 1,
    question: ["1. What does BFSI stand for?"],
    answer: [
      "BFSI stands for Banking, Financial Services, and Insurance. It encompasses institutions that",
      "provide a range of financial products and services."
    ]
  },
  {
    number: 2,
    id: 2,
    question: ["2. Name three core functions of banks."],
    answer: [
      "Accepting deposits, providing loans and advances, and facilitating payments and settlements."
    ]
  },
  {
    number: 3,
    id: 3,
    question: ["3. What are the major regulatory bodies in the BFSI sector?"],
    answer: [
      "The major regulatory bodies are RBI (Reserve Bank of India), SEBI (Securities and Exchange",
      "Board of India), and IRDAI (Insurance Regulatory and Development Authority of India)."
    ]
  },
  {
    number: 4,
    id: 4,
    question: ["4. What is the purpose of KYC in banking?"],
    answer: [
      "KYC (Know Your Customer) ensures customer identity verification to prevent money laundering",
      "and financial fraud."
    ]
  },
  {
    number: 5,
    id: 5,
    question: ["5. What types of bank accounts are commonly available?"],
    answer: [
      "Savings, Current, Fixed Deposit (FD), and Recurring Deposit (RD) accounts."
    ]
  },
  {
    number: 6,
    id: 6,
    question: ["6. What is a Non-Performing Asset (NPA)?"],
    answer: [
      "An NPA is a loan or advance for which the principal or interest payment remains overdue for 90",
      "days or more."
    ]
  },
  {
    number: 7,
    id: 7,
    question: ["7. Define mutual funds."],
    answer: [
      "Mutual funds pool money from investors to invest in diversified assets like stocks, bonds, and",
      "other securities."
    ]
  },
  {
    number: 8,
    id: 8,
    question: ["8. What are SIP, SWP, and STP?"],
    answer: [
      "SIP: Systematic Investment Plan; SWP: Systematic Withdrawal Plan; STP: Systematic Transfer",
      "Plan."
    ]
  },
  {
    number: 9,
    id: 9,
    question: ["9. What is the role of SEBI?"],
    answer: [
      "SEBI regulates securities markets, protects investors, and ensures market integrity."
    ]
  },
  {
    number: 10,
    id: 10,
    question: ["10. Name different types of insurance."],
    answer: [
      "Life, Term, Health, Motor, Travel, Fidelity, Reinsurance, and Double Insurance."
    ]
  },
  {
    number: 11,
    id: 11,
    question: ["11. What is a promissory note?"],
    answer: [
      "A promissory note is a financial instrument in which one party promises in writing to pay a",
      "definite sum of money to another."
    ]
  },
  {
    number: 12,
    id: 12,
    question: ["12. What are negotiable instruments?"],
    answer: [
      "Instruments like cheques, promissory notes, and bills of exchange that guarantee payment to",
      "the bearer."
    ]
  },
  {
    number: 13,
    id: 13,
    question: ["13. Define credit rating."],
    answer: [
      "A credit rating assesses the creditworthiness of a borrower or financial instrument."
    ]
  },
  {
    number: 14,
    id: 14,
    question: ["14. What are chit funds?"],
    answer: [
      "A savings scheme involving regular contributions from members, with funds awarded",
      "periodically to one member."
    ]
  },
  {
    number: 15,
    id: 15,
    question: ["15. Explain CRM in banking."],
    answer: [
      "Customer Relationship Management (CRM) involves using tools and strategies to manage",
      "customer interactions and improve satisfaction."
    ]
  },
  {
    number: 16,
    id: 16,
    question: ["16. What are the components of a bank's liability?"],
    answer: [
      "Deposits, borrowings, and other obligations that appear on the bank's balance sheet."
    ]
  },
  {
    number: 17,
    id: 17,
    question: ["17. What is blockchain's role in BFSI?"],
    answer: [
      "Blockchain enhances security, transparency, and efficiency in transactions across the BFSI",
      "sector."
    ]
  },
  {
    number: 18,
    id: 18,
    question: ["18. What is the function of the IRDAI?"],
    answer: [
      "IRDAI regulates the insurance industry and ensures policyholder protection and fair practices."
    ]
  },
  {
    number: 19,
    id: 19,
    question: ["19. What is credit creation?"],
    answer: [
      "Credit creation refers to banks' ability to expand the money supply by lending more than the",
      "original deposits."
    ]
  },
  {
    number: 20,
    id: 20,
    question: ["20. What is the AIDA sales framework?"],
    answer: [
      "AIDA stands for Attention, Interest, Desire, and Action - a model used in sales to guide",
      "customer behavior."
    ]
  }
];

export default function BSFI  ()  {
  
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

