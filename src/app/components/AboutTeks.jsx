import React from "react";
import Image from "next/image";
const Teks_block = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/Teks_block.webp";
// const teks_about_banner = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/About_teks/teks_about_banner.webp';
const teks2 = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/About_teks/teks_about_banner2.webp"
const vectorImg = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/Vector_img.webp";
const Handshake = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/Hand_shake.webp";
const people = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/people.webp";
const Book_img = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/Book_img.webp";
const About_arrow = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/About_arrow.webp";
import Head from 'next/head';
import Link from "next/link";
const AboutTeks = () => {
  return (
    <>
      <Head>
        <title>Teks Academy – Hyderabad Branches</title>
        <meta name="description" content="Teks Academy has multiple branches in Hyderabad including Ameerpet, Madhapur, Kukatpally, Secunderabad, and Dilsukhnagar. Contact us to learn more." />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "http://schema.org",
                "@type": "LocalBusiness",
                "image": "/assets/img/aboutteks/aboutteks1.webp",
                "telephone": "1800-120-4748",
                "email": "support@teksacademy.com",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Plot No. 30, 3rd Floor, Cyber Heights, H. No: 1, 99/64/30, Rohini Layout Rd,Madhapur",
                  "addressLocality": "Hyderabad",
                  "postalCode": "500081",
                  "country": "India"
                }
              },
              {
                "@context": "http://schema.org",
                "@type": "LocalBusiness",
                "image": "/assets/img/aboutteks/aboutteks1.webp",
                "telephone": "1800-120-4748",
                "email": "support@teksacademy.com",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "2-22-293, Maruti Complex, Plot No 1, near KPHB Metro, Bhagya Nagar Colony, Kukatpally",
                  "addressLocality": "Hyderabad",
                  "postalCode": "500085",
                  "country": "India"
                }
              },
              {
                "@context": "http://schema.org",
                "@type": "LocalBusiness",
                "image": "/assets/img/aboutteks/aboutteks1.webp",
                "telephone": "1800-120-4748",
                "email": "support@teksacademy.com",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "501,5th Floor, Green House Building, next to Passport Office, Ameerpet",
                  "addressLocality": "Hyderabad",
                  "postalCode": "500016",
                  "country": "India"
                }
              },
              {
                "@context": "http://schema.org",
                "@type": "LocalBusiness",
                "image": "/assets/img/aboutteks/aboutteks1.webp",
                "telephone": "1800-120-4748",
                "email": "support@teksacademy.com",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "H.no: 9- 1-127/4, Flat No: 501 & 502 5th Floor, Amsri Faust Building, S.D. Road,",
                  "addressLocality": "Secunderabad",
                  "postalCode": "500025",
                  "country": "India"
                }
              },
              {
                "@context": "http://schema.org",
                "@type": "LocalBusiness",
                "image": "/assets/img/aboutteks/aboutteks1.webp",
                "telephone": "1800-120-4748",
                "email": "support@teksacademy.com",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "5th Floor, Padmavathi Complex, H.No. 16, 11-477/3/2/1, Dilsukh Nagar Main Rd, above Poornima Furnitures, opp. Pillar No 1521",
                  "addressLocality": "Hyderabad",
                  "postalCode": "500060",
                  "country": "India"
                }
              }
            ])
          }}
        />
      </Head>

      
      <div className="main_container flex flex-col xl:mt-4 2xl:pt-4 3xl:pt-6 gap-y-4 lg:gap-y-8 3xl:gap-y-10">
        <div className="h-fit flex flex-col items-center">
          <div className="relative w-fit flex flex-col items-center">
            {" "}
            {/* heading */}
            <div className=" font-semibold text-[1rem] lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2rem] 3xl:text-[2.5rem] leading-[48px] tracking-[-0.014em] flex justify-center">
              <h2 className="  text-[#2A619D]">About&nbsp;</h2>
              <h2 className="">Teks&nbsp;Academy</h2>
            </div>
            <svg
              className="absolute top-8 w-[110%] h-auto" // Increased width and height
              viewBox="0 0 110 12"
            >
              <path
                d="M0 10 Q80 -2 190 27"
                stroke="orangered"
                strokeWidth="0.4"
                fill="transparent"
                strokeLinecap="square"
              />
            </svg>
          </div>
        </div>
        <div className="grid grid-cols-10 xl:grid-cols-11 px-6 gap-y-4 xl:px-0 2xl:mt-4 3xl:mt-0">
          <div className="col-span-10 xl:col-span-6">
            <Image
              src={teks2}
              width={920}
              height={520}
              priority
              alt="Teks Academy About Block "
              className="border rounded-md h-40 sm:h-48 md:h-56 lg:h-[380px] xl:h-[340px] 2xl:h-[480px] 3xl:h-[500px] w-[900px]"
            />
          </div>
          <div className="col-span-10 xl:col-span-5 flex w-full justify-center items-center xl:px-4">
            <div className="text-[#FE543D] flex flex-col justify-center items-start xl:gap-y-3 2xl:w-[90%] 2xl:mx-auto">
              {/* <div className="text-[0.67rem] lg:text-[0.9rem] xl:text-[0.8rem] 2xl:text-[1rem] 3xl:text-[1.2rem]">
              Teks About
            </div> */}
              <div className="text-[1rem] lg:text-[1.5rem] xl:text-[1.24rem] 2xl:text-[2rem] 3xl:text-[2.4rem] text-black font-semibold">
                <Link rel="preconnect" href="/discover/about-us">
                  <div className="">
                    Teks - &nbsp;
                    <span className="text-[#FE543D]">
                      Making Job Cracking Easier!
                    </span>{" "}
                  </div>
                </Link>
              </div>
              <div className="flex flex-col gap-y-4 my-4 2xl:mt-2">
                <div className="w-full font-semibold text-black">
                  <div className="pb-1 text-[0.68rem] lg:text-[0.75rem] 2xl:text-[1.1rem] 3xl:text-[1.2rem]">
                    OUR MISSION :
                  </div>
                  <div className="text-[10px] lg:text-[0.8rem] xl:text-[12px] text-justify  2xl:text-[0.84rem] 3xl:text-[1rem] 2xl:leading-relaxed 3xl:leading-loose font-normal text-black">
                    Our transformative mission at Teks Academy - The best software training
                    institute in India is to empower students and working professionals with
                    the most advanced software courses.
                  </div>
                </div>

                <div className="w-full font-semibold text-black">
                  <div className="pb-1 text-[0.68rem] lg:text-[0.75rem] 2xl:text-[1.1rem] 3xl:text-[1.2rem]">
                    OUR VISION :
                  </div>
                  <div className="text-[10px] lg:text-[0.8rem] text-justify xl:text-[12px] 2xl:text-[0.84rem] 3xl:text-[1rem] 2xl:leading-relaxed 3xl:leading-loose font-normal text-black">
                    Our vision is to make modern technical education accessible to every
                    aspiring student, including those from non-English medium backgrounds,
                    rural areas, and financially weaker sections.
                  </div>
                </div>
              </div>
              <div className="w-full flex justify-center 2xl:justify-start">
                <Link rel="preconnect" href="/discover/about-us">
                  <button className="min-w-[48px] min-h-[48px] mt-3 flex bg-[#FE543D] justify-center items-center rounded-full text-white text-[0.84rem] lg:text-[0.8rem] xl:text-[1rem] w-[140px] h-10 xl:h-12 xl:w-[180px] 3xl:h-14 3xl:w-[220px] relative ">
                    <span className="text-center -translate-x-1/4">Learn More</span>
                    <Image
                      src={About_arrow}
                      width={240}
                      height={15}
                      alt="learn more arrow"
                      className=" absolute right-0 top-0 h-full w-auto"
                    />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* capsule */}
      </div>

      <div className="main_container py-4 lg:py-6 xl:py-8 2xl:py-12">
        <div className="border w-11/12 xl:w-4/5 2xl:w-2/3 h-16 lg:h-24 2xl:h-28 3xl:h-36 mx-auto rounded-full bg-[#2A619D] flex items-center justify-around text-white">
          <div className="flex justify-center items-center gap-x-1 lg:gap-x-2">
            <div className=" border w-7 h-7 lg:w-12 lg:h-12 2xl:w-14 2xl:h-14 3xl:w-[72px] 3xl:h-[72px] flex justify-center items-center rounded-full bg-white">
              <Image src={vectorImg}
                width={74}
                height={74}
                alt="teks academy trainers" className="w-2/3 h-2/3" />
            </div>
            <div className=" text-justify font-semibold text-[8px] md:text-[9px] lg:text-[0.84rem] xl:text-[0.9rem] 2xl:text-[1rem] 3xl:text-[1.34rem] ">
              <div>120+</div>
              <div className="font-normal">Trainers</div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-x-1 lg:gap-x-2">
            <div className=" border w-7 h-7 lg:w-12 lg:h-12 2xl:w-14 2xl:h-14 3xl:w-[72px] 3xl:h-[72px] flex justify-center items-center rounded-full bg-white">
              <Image
                width={74}
                height={74}
                src={Handshake} alt="teks academy trained students" className="w-2/3 h-2/3" />
            </div>
            <div className=" text-justify font-semibold text-[8px] md:text-[9px] lg:text-[0.84rem] xl:text-[0.9rem] 2xl:text-[1rem] 3xl:text-[1.34rem] ">
              <div>48K+</div>
              <div className="font-normal">Trained Students</div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-x-1 lg:gap-x-2">
            <div className=" border w-7 h-7 lg:w-12 lg:h-12 2xl:w-14 2xl:h-14 3xl:w-[72px] 3xl:h-[72px] flex justify-center items-center rounded-full bg-white">
              <Image
                width={74}
                height={74}
                src={people} alt="teks academy working Professionals" className="w-2/3 h-2/3" />
            </div>
            <div className=" text-justify font-semibold text-[8px] md:text-[9px] lg:text-[0.84rem] xl:text-[0.9rem] 2xl:text-[1rem] 3xl:text-[1.34rem] ">
              <div>39K+</div>
              <div className="font-normal">Professionals</div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-x-1 lg:gap-x-2">
            <div className=" border w-7 h-7 lg:w-12 lg:h-12 2xl:w-14 2xl:h-14 3xl:w-[72px] 3xl:h-[72px] flex justify-center items-center rounded-full bg-white">
              <Image
                width={74}
                height={74}
                src={Book_img} alt="teks academy 14+ Years experience" className="w-2/3 h-2/3" />
            </div>
            <div className=" text-justify font-semibold text-[8px] md:text-[9px] lg:text-[0.84rem] xl:text-[0.9rem] 2xl:text-[1rem] 3xl:text-[1.34rem] ">
              <div>14+</div>
              <div className="font-normal">Years</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AboutTeks;
