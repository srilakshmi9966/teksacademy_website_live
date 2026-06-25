import { MdAdd } from "react-icons/md";
import { FaChevronDown, FaMinus } from "react-icons/fa6";

const Accordion = ({ data }) => {
  return (
    <div className="container-fluid">
      {/* Heading */}
      <div className="w-full flex pt-7 lg:pt-11 flex-col items-center">
        <div className="relative w-fit px-2 flex flex-col items-center">
          <div className="text-[1rem] lg:text-[1.8rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-semibold leading-[48px] tracking-[-0.014em] flex">
            <span>Frequently Asked&nbsp;</span>
            <span className="text-[#2A619D]">Questions</span>
          </div>
          <svg className="absolute top-7 w-full h-auto" viewBox="0 0 110 12">
            <path
              d="M0 10 Q80 -4 190 27"
              stroke="orangered"
              strokeWidth="0.4"
              fill="transparent"
              strokeLinecap="square"
            />
          </svg>
        </div>
      </div>

      {/* Accordion */}
      <div className="w-full mx-auto pb-6 pt-4 mt-6">
        <div className="rounded-xl overflow-hidden border max-w-[1200px] mx-auto">
          {data?.map((item, index) => (
            <details
              key={index}
              className="group [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="cursor-pointer flex justify-between items-center py-3 px-4 text-sm lg:text-base font-normal border text-left bg-white hover:bg-gray-100 transition-colors duration-300">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 p-2 rounded-full bg-[#2a619d] text-white flex items-center justify-center text-[12px] font-semibold">
                    {index + 1}
                  </div>
                  <span className="text-gray-900">{item.title}</span>
                </div>
                <FaChevronDown className="w-4 h-4 text-gray-500 transition-transform duration-200 group-open:rotate-180" />
              </summary>

              <div className="px-6 py-4 flex  text-gray-700 bg-white text-xs font-normal  lg:text-base">
                {item.content}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );


  
};

export default Accordion;
