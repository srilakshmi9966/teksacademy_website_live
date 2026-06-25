import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";
export const metadata = {
  title: "Best VLSI Interview Questions and Answers | Teks Academy",
  description:
    "Prepare for your VLSI interview with the most relevant questions and expert answers. Sharpen your skills with practical tips and in-depth explanations.",
};
const interviewques = [
  {
    id: 1,
    question: ["1. What is VLSI?"],
    answer: [
      "VLSI (Very Large Scale Integration) is the process of creating integrated circuits by combining thousands to millions of transistors on a single chip."
    ]
  },
  {
    id: 2,
    question: ["2. What is the difference between ASIC and FPGA?"],
    answer: [
      " ASIC: Application-Specific Integrated Circuit, custom-designed for a particular use.",
      " FPGA: Field-Programmable Gate Array, programmable after manufacturing."
    ]
  },
  {
    id: 3,
    question: ["3. What is Moore’s Law?"],
    answer: [
      "Moore’s Law states that the number of transistors in an IC doubles approximately every two years."
    ]
  },
  {
    id: 4,
    question: ["4. What is the difference between combinational and sequential circuits?"],
    answer: [
      " Combinational: Output depends only on current inputs.",
      " Sequential: Output depends on current inputs and past states (uses memory elements)."
    ]
  },
  {
    id: 5,
    question: ["5. What is setup time and hold time?"],
    answer: [
      " Setup Time: Minimum time before the clock edge that data must be stable.",
      " Hold Time: Minimum time after the clock edge that data must remain stable."
    ]
  },
  {
    id: 6,
    question: ["6. What is metastability?"],
    answer: [
      "A condition in flip-flops where the output is unpredictable due to violation of setup or hold time."
    ]
  },
  {
    id: 7,
    question: ["7. What is RTL in VLSI?"],
    answer: [
      "Register Transfer Level – a design abstraction representing data flow between registers using hardware description languages."
    ]
  },
  {
    id: 8,
    question: ["8. What is CMOS?"],
    answer: [
      "Complementary Metal-Oxide-Semiconductor – uses both NMOS and PMOS transistors for logic implementation."
    ]
  },
  {
    id: 9,
    question: ["9. What are NMOS and PMOS?"],
    answer: [
      " NMOS: Active when gate voltage is high.",
      " PMOS: Active when gate voltage is low."
    ]
  },
  {
    id: 10,
    question: ["10. What is the difference between latch and flip-flop?"],
    answer: [
      " Latch: Level-triggered.",
      " Flip-Flop: Edge-triggered."
    ]
  },
  {
    id: 11,
    question: ["11. What is fan-in and fan-out?"],
    answer: [
      " Fan-in: Number of inputs a gate can handle.",
      " Fan-out: Number of inputs a gate output can drive."
    ]
  },
  {
    id: 12,
    question: ["12. What is propagation delay?"],
    answer: [
      "Time taken for the output of a gate to respond after the input changes."
    ]
  },
  {
    id: 13,
    question: ["13. What is clock skew?"],
    answer: [
      "Difference in arrival time of the clock signal at different parts of the circuit."
    ]
  },
  {
    id: 14,
    question: ["14. What is power gating?"],
    answer: [
      "Technique to reduce leakage power by turning off power to unused blocks."
    ]
  },
  {
    id: 15,
    question: ["15. What is dynamic and static power consumption?"],
    answer: [
      " Dynamic: Due to switching activity.",
      " Static: Due to leakage current."
    ]
  },
  {
    id: 16,
    question: ["16. What is synthesis in VLSI?"],
    answer: [
      "Converting RTL code (Verilog/VHDL) into gate-level netlist."
    ]
  },
  {
    id: 17,
    question: ["17. What is floorplanning?"],
    answer: [
      "Arranging blocks and macros on a chip before place and route."
    ]
  },
  {
    id: 18,
    question: ["18. What is clock gating?"],
    answer: [
      "A technique to reduce dynamic power by disabling the clock in idle modules."
    ]
  },
  {
    id: 19,
    question: ["19. What is IR drop?"],
    answer: [
      "Voltage drop due to resistance in power delivery network."
    ]
  },
  {
    id: 20,
    question: ["20. What is electromigration?"],
    answer: [
      "Movement of metal atoms due to high current density causing circuit failure."
    ]
  },
  {
    id: 21,
    question: ["21. What is a standard cell?"],
    answer: [
      "Pre-designed, reusable logic blocks used in ASIC design."
    ]
  },
  {
    id: 22,
    question: ["22. What is DRC and LVS?"],
    answer: [
      " DRC: Design Rule Check – ensures layout follows fabrication rules.",
      " LVS: Layout vs tic – ensures layout matches circuit tic."
    ]
  },
  {
    id: 23,
    question: ["23. What is a netlist?"],
    answer: [
      "A file containing components and their interconnections."
    ]
  },
  {
    id: 24,
    question: ["24. What is hold violation and how to fix it?"],
    answer: [
      "A condition where data changes too soon after the clock edge. Fixed using delay buffers."
    ]
  },
  {
    id: 25,
    question: ["25. What is setup violation and how to fix it?"],
    answer: [
      "Data arrives too late before the clock edge. Fixed by reducing logic delay or improving clock distribution."
    ]
  },
  {
    id: 26,
    question: ["26. What is scan chain?"],
    answer: [
      "A chain of flip-flops used for testing by shifting in test patterns."
    ]
  },
  {
    id: 27,
    question: ["27. What is ATPG?"],
    answer: [
      "Automatic Test Pattern Generation – used for generating test vectors for fault detection."
    ]
  },
  {
    id: 28,
    question: ["28. What is BIST?"],
    answer: [
      "Built-In Self-Test – circuit can test itself using internal logic."
    ]
  },
  {
    id: 29,
    question: ["29. What is timing analysis?"],
    answer: [
      "The process of checking whether the circuit meets setup and hold timing requirements."
    ]
  },
  {
    id: 30,
    question: ["30. What is STA?"],
    answer: [
      "Static Timing Analysis – calculates worst-case timing without simulating all inputs."
    ]
  },
  {
    id: 31,
    question: ["31. What is pipelining?"],
    answer: [
      "Splitting tasks into stages to improve throughput."
    ]
  },
  {
    id: 32,
    question: ["32. What is Moore machine vs Mealy machine?"],
    answer: [
      " Moore: Output depends only on state.",
      " Mealy: Output depends on state and input."
    ]
  },
  {
    id: 33,
    question: ["33. What is a multiplexer?"],
    answer: [
      "A digital switch that selects one input from many and forwards it to output."
    ]
  },
  {
    id: 34,
    question: ["34. What is a priority encoder?"],
    answer: [
      "Encodes the input line with the highest priority."
    ]
  },
  {
    id: 35,
    question: ["35. What is glitch in digital logic?"],
    answer: [
      "An unwanted transition due to gate delays causing incorrect output."
    ]
  },
  {
    id: 36,
    question: ["36. What is cross talk?"],
    answer: [
      "Unwanted coupling between adjacent wires causing signal interference."
    ]
  },
  {
    id: 37,
    question: ["37. What is yield in VLSI fabrication?"],
    answer: [
      "Percentage of functioning chips per wafer."
    ]
  },
  {
    id: 38,
    question: ["38. What is the difference between Verilog and VHDL?"],
    answer: [
      "Verilog is more C-like, widely used in the US. VHDL is strongly typed, popular in Europe."
    ]
  },
  {
    id: 39,
    question: ["39. What is RTL-to-GDSII flow?"],
    answer: [
      "Design process from coding to final layout – includes synthesis, P&R, DRC, LVS."
    ]
  },
  {
    id: 40,
    question: ["40. What is physical design?"],
    answer: [
      "Converting netlist into layout (placement, routing, and verification)."
    ]
  },
  {
    id: 41,
    question: ["41. What is Design for Testability (DFT)?"],
    answer: [
      "Adding test logic to improve test coverage and ease debugging."
    ]
  },
  {
    id: 42,
    question: ["42. What is latch-up in CMOS?"],
    answer: [
      "A short circuit due to parasitic transistors turning on, causing high current draw."
    ]
  },
  {
    id: 43,
    question: ["43. What is dual-rail logic?"],
    answer: [
      "Logic using both true and complementary signals to reduce noise."
    ]
  },
  {
    id: 44,
    question: ["44. What is race condition?"],
    answer: [
      "Undesired behavior when circuit output depends on the order of signal arrival."
    ]
  },
  {
    id: 45,
    question: ["45. What is a PLA (Programmable Logic Array)?"],
    answer: [
      "A programmable device used to implement combinational logic."
    ]
  },
  {
    id: 46,
    question: ["46. What is technology node?"],
    answer: [
      "Feature size (e.g., 7nm, 5nm) indicating the minimum transistor dimension."
    ]
  },
  {
    id: 47,
    question: ["47. What is antenna effect in VLSI?"],
    answer: [
      "Charge accumulation during plasma etching that can damage transistors."
    ]
  },
  {
    id: 48,
    question: ["48. What is GDSII file?"],
    answer: [
      "The final file format used to represent the layout of an IC for fabrication."
    ]
  },
  {
    id: 49,
    question: ["49. What is the purpose of decoupling capacitors?"],
    answer: [
      "To suppress voltage fluctuations by stabilizing power supply lines."
    ]
  },
  {
    id: 50,
    question: ["50. What is the role of a D flip-flop?"],
    answer: [
      "It stores and synchronizes data on the rising/falling edge of the clock."
    ]
  }
];



export default function  vlsi () {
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
