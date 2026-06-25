'use client'
import Image from "next/image";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosCall } from "react-icons/io";
import { IoMdMail } from "react-icons/io";
const teksacademy = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy.webp";
import { TiSocialFacebook } from "react-icons/ti";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoIosArrowForward } from "react-icons/io";
import { BiLogoFlutter } from "react-icons/bi";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ImYoutube } from "react-icons/im";
const Footer = () => {
  const [address, setAddress] = useState("Secunderabad");
  const [contact, setContact] = useState('1800-120-4748');
  const [mapLink, setMapLink] = useState('')
  const pathname = usePathname();
  const lastPart = pathname.split("/").pop();
  const branchURL = [{ url: 'best-software-training-institute-ameerpet', address: 'Ameerpet', contact: '+91 78159 24610', mapLink: "https://maps.app.goo.gl/DEJPLcRep2foBWXUA" },
  { url: 'best-software-training-institute-bangalore', address: 'Bangalore', contact: '+91 70754 63275', mapLink: "https://maps.app.goo.gl/q5cKaAwGeHhYAnci9" },
  { url: 'best-software-training-institute-dilsukhnagar', address: 'Dilsukhnagar', contact: '+91 78159 24700', mapLink: "https://maps.app.goo.gl/Qmx1zFRAAQ8xRxq6A" },
  { url: 'best-software-training-institute-hiteccity', address: 'Hitec City', contact: '+91 78159 24622', mapLink: "https://maps.app.goo.gl/uDTBbgm23Meb4ZYTA" },
  { url: 'best-software-training-institute-kukatpally', address: 'Kukatpally', contact: '+91 86884 08352', mapLink: "https://maps.app.goo.gl/rqc7zPPy5uFn718AA" },
  { url: 'best-software-training-institute-mehdipatnam', address: 'Mehdipatnam', contact: '+91 98660 47567', mapLink: "https://maps.app.goo.gl/xsxXrR3icySgjRer6" },
  { url: 'best-software-training-institute-salem', address: 'Salem', contact: '+91 97885 77788', mapLink: "https://maps.app.goo.gl/NtBxRhe4qP3c1LRX8" },
  { url: 'best-software-training-institute-secunderabad', address: 'Secunderabad', contact: '+91 92814 66365', mapLink: "https://maps.app.goo.gl/NHgBnjTc11wp2WUQ7" },
  { url: 'best-software-training-institute-visakhapatnam', address: 'Visakhapatnam', contact: '+91 91333 08352', mapLink: "https://maps.app.goo.gl/KKTvLKe9hmEgBhtF8" }
  ];
  useEffect(() => {
    const branchData = branchURL.find((branch) => branch.url === lastPart);
    if (branchData) {
      setAddress(branchData.address);
      setContact(branchData.contact);
      setMapLink(branchData.mapLink);
    } else {
      // Optionally set default values or handle cases where lastPart doesn't match
      setAddress("Secunderabad");
      setContact("1800-120-4748");
      setMapLink('https://maps.app.goo.gl/NHgBnjTc11wp2WUQ7')
    }
  }, [lastPart, branchURL]);
  return (
    <footer className="relative bg-black text-white">
      <div className="">
        <div className="bg-[#0E2849]">
          <div className="main_container mx-auto pt-4 lg:py-4 xl:py-5">
            <div className="w-full lg:w-11/12 xl:w-11/12 xs:p-4 lg:p-0  mx-auto">
              <div className="relative flex flex-wrap items-center lg:gap-x-6 xs:gap-x-10 sm:gap-x-16 md:gap-x-28 md:gap-y-4 lg:justify-between text-center md:text-left xs:text-left">
                <div className="mb-4 cursor-pointer md:mb-0">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl flex items-center">
                      <FaLocationDot className="w-5 md:h-5 2xl:mt-4" />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[14px] text-[#FE543D] mb-1">
                        Address:
                      </span>
                      <Link
                        href={mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="font-normal xs:text-[14px] lg:text-[1rem] 2xl:text-[1.2rem] 3xl:text-[1.3rem]">
                          {address}
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="mb-4 md:mb-0">
                  <div className="flex cursor-pointer items-center space-x-2">
                    <span className="text-xl flex items-center">
                      <IoIosCall className="w-5 md:h-5 2xl:mt-5" />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[14px] text-[#FE543D] mb-1">
                        Phone:
                      </span>
                      <span className="font-medium xs:text-[14px] lg:text-[1rem] 2xl:text-[1.2rem] 3xl:text-[1.3rem]">{contact}</span>
                    </div>
                  </div>
                </div>
                <div className="mb-4 cursor-pointer md:mb-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl flex items-center">
                      <IoMdMail className="w-5 md:h-5 2xl:mt-5" />
                    </span>
                    <div className="flex  flex-col">
                      <span className="text-[14px] text-[#FE543D]">
                        Email:
                      </span>
                      <span className="font-normal xs:text-[14px] lg:text-[1rem] 2xl:text-[1.2rem] 3xl:text-[1.3rem]">
                        <a href="mailto:info@teksacademy.com">
                          support@teksacademy.com
                        </a>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="footer-bg">
          <div className="main_container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] xl:grid-cols-[30%_70%] py-10 gap-x-4">
              <div className="flex flex-col items-center lg:justify-center xl:items-start">
                <Image
                  width={100}
                  height={120}
                  src={teksacademy}
                  alt="Teks Academy logo"
                  className="w-64 mb-4"
                />
                <div className="text-white text-center md:text-left">
                  <div className="font-medium  text-md text-[#C4C4C4]">
                    Official Address
                  </div>
                  <div className="font-light text-[14px] w-[250px] break-words leading-7">
                    5th Floor, Amsri Faust Building, Sarojini Devi
                    Rd, Opposite Pista House, Secunderabad, Telangana - 500025
                  </div>
                </div>
                <div className="font-semibold text-md text-[#C4C4C4] mt-4">
                  Follow Us
                </div>
                <div className="flex space-x-4 mt-2 items-center">
                  <Link href='https://www.facebook.com/teksacademy' target="_blank"><TiSocialFacebook className="w-8 h-8 p-1 text-[#FE543D] bg-slate-600 rounded-full" /></Link>
                  <Link href='https://www.instagram.com/teks_academy/' target="_blank"><FaInstagram className="w-8 h-8 p-2 text-[#FE543D] bg-slate-600 rounded-full" /></Link>
                  <Link href='https://www.linkedin.com/company/teks-academy' target="_blank"> <FaLinkedin className="w-8 h-8 p-2 text-[#FE543D] bg-slate-600 rounded-full" /></Link>
                  <Link href="https://www.youtube.com/@teksacademy/playlists" target="_blank"> <ImYoutube className="w-8 h-8 p-2 text-[#FE543D] bg-slate-600 rounded-full" /></Link>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
                {/* Discover */}
                <div className="flex flex-col items-start mt-8">
                  <h3 className="font-normal text-lg mb-4">Discover</h3>
                  <ul className="text-white space-y-2">
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link href="/success-stories">Success Stories</Link>
                    </li>
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link href="/discover/about-us">About Us</Link>
                    </li>
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link href="/apply-for-jobs"> Apply For Jobs</Link>
                    </li>
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link href="/placements/alumni">Alumni</Link>
                    </li>
                  </ul>
                </div>
                {/* Resources */}
                <div className="flex flex-col items-start mt-8">
                  <h3 className="font-normal text-lg mb-4">Resources</h3>
                  <ul className="text-white space-y-2">
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link href="/resources/ebook">E-Books</Link>
                    </li>
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link href="https://www.youtube.com/@teksacademy/playlists" target="_blanket" >
                        Video Lectures
                      </Link>
                    </li>
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link href="/resources/interview-questions">
                        Interview Questions
                      </Link>
                    </li>
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link
                        href="/blogs"
                        target="_blank"
                        className="hover:underline flex items-center font-normal text-[14px]"
                      >
                        Blogs
                      </Link>
                    </li>
                  </ul>
                </div>
                {/* Join Teks Academy */}
                <div className="flex flex-col items-start mt-8">
                  <h3 className="font-normal text-lg mb-4">
                    Join Teks Academy
                  </h3>
                  <ul className="text-white space-y-2">
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide cursor-pointer">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link
                        href="https://students.teksacademy.com/auth/login/"
                        target="_blank"
                      >
                        Student Login
                      </Link>
                    </li>
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide cursor-pointer">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link href="/forms/freedemo">Book A Demo</Link>
                    </li>
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide cursor-pointer">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link href="/discover/contact-us">Enroll Now</Link>
                    </li>
                  </ul>
                </div>
                {/* Policies */}
                <div className="flex flex-col items-start mt-8">
                  <h3 className="font-normal text-lg mb-4">Policies</h3>
                  <ul className="text-white space-y-2">
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link href="/privacy-policy">
                        Privacy Policy
                      </Link>
                    </li>
                    <li className="flex items-center text-[14px] font-normal hover:text-[#FC6441] tracking-wide">
                      <BiLogoFlutter className=" transform scale-x-[-1] mr-2 hover:text-[#FC6441]" />
                      <Link href="/policyagreements/terms-of-service">
                        Terms & Conditions
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* Footer Bottom */}
      <div className="bg-[#031A53] py-4">
        <div className="main_container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white text-sm">
            {/* Left Column */}
            <div className="text-center md:text-left mb-2 md:mb-0">
              <span className="text-[#fff] font-normal">
                Made with ❤️ in Hyderabad, India
              </span>
            </div>
            {/* Middle Column */}
            <div className="text-center mb-2 md:mb-0">
              Copyright © 2025{" "}
              <span className="text-[#FE543D] font-semibold">Kapil Knowledge Hub Pvt Ltd</span>{" "}
              || All Rights Reserved
            </div>
            {/* Right Column */}
            <div className="text-center md:text-right mb-2 md:mb-0">
              <Link href="https://infozit.com/"
                target="_blank"
              >
                <div className="">Developed By <span className="text-[#FE543D] font-semibold">InfozIT</span></div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
