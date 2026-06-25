import Image from "next/image";
import { MdOutlineCheckCircleOutline } from "react-icons/md";

import IIT_New_Logos1 from "@/assets/IIT_New_Logos1.jpg";
import IIT_New_Logos2 from "@/assets/IIT_New_Logos2.jpg";
import IIT_New_Logos3 from "@/assets/IIT_New_Logos3.jpg";
import IIT_New_Logos4 from "@/assets/IIT_New_Logos4.jpg";

export default function IITPartnership() {
    const partners = [
        {
            title: "IIT Hyderabad",
            role: "Knowledge Partner",
            image: IIT_New_Logos1,
            borderColor: "border-b-2 border-green-500",
            textColor: "text-green-600",
            dividerColor: "from-green-500 to-transparent",
            iconColor: "text-green-500",
            points: ["IIT Certification", "Guest Lectures", "Industry Projects"],
        },
        {
            title: "IIT Bombay",
            role: "Research Partner",
            image: IIT_New_Logos2,
            borderColor: "border-b-2 border-blue-500",
            textColor: "text-blue-600",
            dividerColor: "from-blue-500 to-transparent",
            iconColor: "text-blue-500",
            points: ["Advanced Modules", "IIT ID Cards", "Mentorship"],
        },
        {
            title: "IIT Palakkad",
            role: "Training Partner",
            image: IIT_New_Logos3,
            borderColor: "border-b-2 border-purple-500",
            textColor: "text-purple-600",
            dividerColor: "from-purple-500 to-transparent",
            iconColor: "text-purple-500",
            points: ["Admission Letters", "IIT T-Shirts", "Certifications"],
        },
        {
            title: "JAIN University",
            role: "Academic Partner",
            image: IIT_New_Logos4,
            borderColor: "border-b-2 border-orange-500",
            textColor: "text-orange-600",
            dividerColor: "from-orange-500 to-transparent",
            iconColor: "text-orange-500",
            points: ["Degree Programs", "Alumni Network", "Workshops"],
        },
    ];

    return (
        <section
            className="relative py-12 overflow-hidden bg-no-repeat bg-cover bg-center"
            style={{
                backgroundImage: "url('/patna/partners_bg.png')",
            }}>
            <div className="absolute inset-0 bg-white/60 -z-10"></div>
            <div className="main_container relative mx-auto px-6">
                {/* HEADER */}
                <div className="text-center mb-16">
                    <div className="text-2xl lg:text-4xl md:text-5xl font-bold text-[#243b5a]">
                        Our Academic Partners
                    </div>
                    <div className="mt-4 text-md lg:text-xl text-[#6c8ab1]">
                        Strengthening education through strategic alliances
                    </div>
                </div>

                {/* CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-1  lg:grid-cols-2 2xl:grid-cols-4 gap-10">
                    {partners.map((item, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-3xl p-10 text-center shadow-lg 
                            hover:shadow-xl hover:-translate-y-2 transition-all duration-300
                            ${item.borderColor}`}
                        >
                            {/* Logo */}
                            <div className="mb-6 flex justify-center">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    width={170}
                                    height={80}
                                    className="object-contain"
                                />
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl font-bold text-[#2f4b6e]">
                                {item.title}
                            </h3>

                            {/* Role */}
                            <p className={`mt-2 text-lg font-medium ${item.textColor}`}>
                                {item.role}
                            </p>

                            {/* Thin Divider */}
                            <div
                                className={`h-[1px] w-full my-6 bg-gradient-to-r ${item.dividerColor}`}
                            ></div>

                            {/* Points - NO bg-gray added */}
                            <ul className="space-y-3 text-gray-600">
                                {item.points.map((point, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-3 !bg-transparent"
                                    >
                                        <MdOutlineCheckCircleOutline
                                            size={18}
                                            className={`${item.iconColor} mt-1`}
                                        />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
