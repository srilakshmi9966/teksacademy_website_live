import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";
export const metadata = {
  title: "Best SAP MM Interview Questions and Answers",
  description:
    "Prepare for your SAP MM (Materials Management) interview with top questions and expert answers. Understand key concepts with clear explanations for success.",
};
const interviewques = [
  {
    number: 1,
    id: 1,
    question: ["1. What is SAP MM?"],
    answer: [
      "SAP MM (Materials Management) is a module in SAP ERP that handles procurement, inventory management, and material valuation.",
      "It supports functions such as purchasing, inventory, and invoice verification."
    ]
  },
  {
    number: 2,
    id: 2,
    question: ["2. What are the key components of SAP MM?"],
    answer: [
      "Key components include Purchasing, Inventory Management, Material Master, Vendor Master, Invoice Verification, and Inventory Valuation."
    ]
  },
  {
    number: 3,
    id: 3,
    question: ["3. What is a purchase requisition?"],
    answer: [
      "A purchase requisition is an internal document generated to request the procurement of materials or services.",
      "It is the first step in the procurement cycle."
    ]
  },
  {
    number: 4,
    id: 4,
    question: ["4. What is the difference between a purchase requisition and a purchase order?"],
    answer: [
      "A purchase requisition is an internal request, while a purchase order is a formal document sent to the vendor to procure materials or services."
    ]
  },
  {
    number: 5,
    id: 5,
    question: ["5. What is a material master record?"],
    answer: [
      "It is a central source of information related to a material, containing data such as description, unit of measure, purchasing details, and storage data."
    ]
  },
  {
    number: 6,
    id: 6,
    question: ["6. What is a vendor master record?"],
    answer: [
      "A vendor master holds data about external suppliers and includes general data, purchasing data, and company code-specific data."
    ]
  },
  {
    number: 7,
    id: 7,
    question: ["7. What is the importance of material types in SAP MM?"],
    answer: [
      "Material types determine how materials are managed in inventory and how they are procured.",
      "Examples include RAW (raw materials), ROH (consumables), and FERT (finished goods)."
    ]
  },
  {
    number: 8,
    id: 8,
    question: ["8. What are purchasing info records?"],
    answer: [
      "Purchasing info records store data related to a vendor and a material combination, such as pricing, lead time, and delivery terms."
    ]
  },
  {
    number: 9,
    id: 9,
    question: ["9. What is a source list in SAP MM?"],
    answer: [
      "A source list specifies the preferred vendor(s) for a material and is used to control the source determination process during procurement."
    ]
  },
  {
    number: 10,
    id: 10,
    question: ["10. What is quota arrangement?"],
    answer: [
      "It is used to determine the proportion of procurement that should be assigned to different sources of supply based on predefined quotas."
    ]
  },
  {
    number: 11,
    id: 11,
    question: ["11. What are the steps in the procurement cycle?"],
    answer: [
      "The cycle includes requirement determination, source determination, vendor selection, purchase order processing, goods receipt, and invoice verification."
    ]
  },
  {
    number: 12,
    id: 12,
    question: ["12. What is a request for quotation (RFQ)?"],
    answer: [
      "An RFQ is a document used to invite vendors to submit quotations for supplying materials or services."
    ]
  },
  {
    number: 13,
    id: 13,
    question: ["13. What is the purpose of a purchase order?"],
    answer: [
      "A purchase order is a legally binding document sent to a vendor, confirming the purchase of materials or services."
    ]
  },
  {
    number: 14,
    id: 14,
    question: ["14. What are outline agreements in SAP MM?"],
    answer: [
      "These are long-term purchasing agreements that include contracts and scheduling agreements with vendors for specific materials or services."
    ]
  },
  {
    number: 15,
    id: 15,
    question: ["15. What is a scheduling agreement?"],
    answer: [
      "It is a type of outline agreement where delivery dates and quantities are specified for a material, and deliveries are made according to this schedule."
    ]
  },
  {
    number: 16,
    id: 16,
    question: ["16. What is goods receipt in SAP MM?"],
    answer: [
      "Goods receipt is the process of receiving materials into inventory.",
      "It updates stock levels and generates accounting documents."
    ]
  },
  {
    number: 17,
    id: 17,
    question: ["17. What is a movement type?"],
    answer: [
      "Movement types are used to differentiate between various kinds of stock movements, such as 101 for goods receipt and 201 for goods issue."
    ]
  },
  {
    number: 18,
    id: 18,
    question: ["18. What is the difference between stock transfer and transfer posting?"],
    answer: [
      "Stock transfer involves physical movement of materials, whereas transfer posting is used for changes in stock type or location without physical movement."
    ]
  },
  {
    number: 19,
    id: 19,
    question: ["19. What are stock types in SAP MM?"],
    answer: [
      "Stock types include unrestricted stock, quality inspection stock, and blocked stock, representing different statuses of inventory."
    ]
  },
  {
    number: 20,
    id: 20,
    question: ["20. What is physical inventory?"],
    answer: [
      "Physical inventory is the process of counting actual stock to verify and correct the stock records in the system."
    ]
  },
  {
    number: 21,
    id: 21,
    question: ["21. What is invoice verification in SAP MM?"],
    answer: [
      "Invoice verification is the process of matching the vendor invoice with the purchase order and goods receipt to ensure accurate payment."
    ]
  },
  {
    number: 22,
    id: 22,
    question: ["22. What is the difference between planned and unplanned delivery costs?"],
    answer: [
      "Planned costs are known in advance and added to the PO, while unplanned costs are unexpected and entered during invoice verification."
    ]
  },
  {
    number: 23,
    id: 23,
    question: ["23. What is a pricing procedure?"],
    answer: [
      "A pricing procedure defines how prices and costs (like taxes and discounts) are calculated in purchasing documents."
    ]
  },
  {
    number: 24,
    id: 24,
    question: ["24. How is the valuation of material done in SAP MM?"],
    answer: [
      "Valuation can be done using standard price or moving average price based on the material type and valuation class."
    ]
  },
  {
    number: 25,
    id: 25,
    question: ["25. What is the use of condition types in pricing?"],
    answer: [
      "Condition types represent individual pricing elements, such as gross price, discount, or freight, in the pricing procedure."
    ]
  },
  {
    number: 26,
    id: 26,
    question: ["26. What is batch management?"],
    answer: [
      "Batch management is used to manage and track materials in batches, typically for quality control and traceability purposes."
    ]
  },
  {
    number: 27,
    id: 27,
    question: ["27. What are release strategies?"],
    answer: [
      "Release strategies define approval workflows for purchasing documents such as purchase requisitions and purchase orders."
    ]
  },
  {
    number: 28,
    id: 28,
    question: ["28. What is MRP in SAP MM?"],
    answer: [
      "MRP (Material Requirements Planning) ensures that materials are available in the right quantity at the right time by analyzing stock and demand."
    ]
  },
  {
    number: 29,
    id: 29,
    question: ["29. What is the purpose of split valuation?"],
    answer: [
      "Split valuation allows valuation of a material by different criteria, such as origin or procurement type (in-house vs. external)."
    ]
  },
  {
    number: 30,
    id: 30,
    question: ["30. What are consignment stocks?"],
    answer: [
      "Consignment stocks are stored at the company’s premises but owned by the vendor until they are used or consumed."
    ]
  },
  {
    number: 31,
    id: 31,
    question: ["31. What is subcontracting in SAP MM?"],
    answer: [
      "Subcontracting is a procurement process where raw materials are provided to a vendor who processes them into finished goods."
    ]
  },
  {
    number: 32,
    id: 32,
    question: ["32. What is third-party procurement?"],
    answer: [
      "In third-party procurement, goods are delivered directly from the vendor to the customer without being received by the purchasing company."
    ]
  },
  {
    number: 33,
    id: 33,
    question: ["33. What is an account assignment category?"],
    answer: [
      "It determines the type of account assignment (e.g., cost center, asset) and controls how costs are posted for the purchased material."
    ]
  },
  {
    number: 34,
    id: 34,
    question: ["34. What is a blanket purchase order?"],
    answer: [
      "A blanket PO is used for procurement of services or consumables without specifying exact quantities and delivery dates."
    ]
  },
  {
    number: 35,
    id: 35,
    question: ["35. What are the types of purchase orders in SAP MM?"],
    answer: [
      "Standard PO, subcontracting PO, third-party PO, stock transport order, and consignment PO."
    ]
  },
  {
    number: 36,
    id: 36,
    question: ["36. What is automatic account determination?"],
    answer: [
      "It determines the G/L accounts automatically for inventory postings based on settings in SAP configuration."
    ]
  },
  {
    number: 37,
    id: 37,
    question: ["37. What is LIV (Logistics Invoice Verification)?"],
    answer: [
      "LIV is the process of verifying invoices against goods receipts and purchase orders for payment processing."
    ]
  },
  {
    number: 38,
    id: 38,
    question: ["38. What is the role of organizational structure in SAP MM?"],
    answer: [
      "It defines the hierarchy such as company code, plant, storage location, and purchasing organization, which is critical for transaction processing."
    ]
  },
  {
    number: 39,
    id: 39,
    question: ["39. What is the function of a purchasing group?"],
    answer: [
      "A purchasing group represents the buyer or group of buyers responsible for procurement activities in the organization."
    ]
  },
  {
    number: 40,
    id: 40,
    question: ["40. What is a material group?"],
    answer: [
      "A material group is a classification of materials with similar attributes used to streamline procurement and reporting."
    ]
  },
  {
    number: 41,
    id: 41,
    question: ["41. What is a service entry sheet?"],
    answer: [
      "It is used to record the services performed by a vendor before processing the invoice."
    ]
  },
  {
    number: 42,
    id: 42,
    question: ["42. What is the importance of document types in SAP MM?"],
    answer: [
      "Document types define the purpose and number range of purchasing documents such as PO, PR, contracts, etc."
    ]
  },
  {
    number: 43,
    id: 43,
    question: ["43. What is GR/IR account in SAP?"],
    answer: [
      "Goods Receipt/Invoice Receipt (GR/IR) account is a clearing account used during goods receipt and invoice verification."
    ]
  },
  {
    number: 44,
    id: 44,
    question: ["44. What is the transaction code for creating a purchase order?"],
    answer: ["The transaction code is ME21N."]
  },
  {
    number: 45,
    id: 45,
    question: ["45. What is the transaction code for goods receipt?"],
    answer: ["The transaction code is MIGO."]
  },
  {
    number: 46,
    id: 46,
    question: ["46. What is the transaction code for invoice verification?"],
    answer: ["The transaction code is MIRO."]
  },
  {
    number: 47,
    id: 47,
    question: ["47. What is the purpose of customizing in SAP MM?"],
    answer: [
      "Customization tailors SAP to the organization’s needs by configuring settings in IMG (Implementation Guide)."
    ]
  },
  {
    number: 48,
    id: 48,
    question: ["48. What is the difference between contract and scheduling agreement?"],
    answer: [
      "Contract is a long-term agreement with no fixed delivery dates, while a scheduling agreement contains delivery schedules."
    ]
  },
  {
    number: 49,
    id: 49,
    question: ["49. What are internal tables in SAP MM?"],
    answer: [
      "Internal tables are temporary data storage areas used in ABAP programs to perform operations like data selection and manipulation."
    ]
  },
  {
    number: 50,
    id: 50,
    question: ["50. What is the purpose of IDoc in SAP MM?"],
    answer: [
      "IDoc (Intermediate Document) is a data structure used for exchanging information between SAP and external systems."
    ]
  }
];

export default function  sapMM () {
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


