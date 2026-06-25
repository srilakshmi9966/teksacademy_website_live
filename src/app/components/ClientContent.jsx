import React from "react";
import { lazyLoad } from "@/app/lib/lazyLoad";
const Accordian = lazyLoad("Accordian");
const Coursepagebanner = lazyLoad("Coursepagebanner");
const Excel = lazyLoad("Excel");
const Hiringcompanies = lazyLoad("Hiringcompanies");
const MostSearchedTerms = lazyLoad("MostSearchedTerms");
const Nutshell = lazyLoad("Nutshell");
const Partners = lazyLoad("Partners");
const Partnershiptabs = lazyLoad("Partnershiptabs");
const Successstories = lazyLoad("Successstories");
const Workingprofessinal = lazyLoad("Workingprofessional");
const Tshirtsection = lazyLoad("Tshirtsection");
const Coursefee = lazyLoad("Coursefee");
const Gallery = lazyLoad("Gallery");
const Iitguwathi = lazyLoad("Iitguwathi");
const AboutTeks = lazyLoad("AboutTeks");
const Awards = lazyLoad("Awards");
const BranchName = lazyLoad("BranchName");
const Courselist = lazyLoad("Courselist");
const Customform = lazyLoad("Customform");
const FeaturedIn = lazyLoad("FeaturedIn");
const Navbar = lazyLoad("Navbar");
export default function ClientContent({ courseData }) {
  return (
    <div>
      <Coursepagebanner />
      <Accordian />
      <Excel />
      <Coursefee courseName={courseData.coursename} />
      <Hiringcompanies />
      <MostSearchedTerms />
      <Nutshell />
      <Partners />
      {/* <Partnershiptabs /> */}
      <Successstories />
      <Workingprofessinal />
      <Tshirtsection />
      <Gallery />
      <Iitguwathi />
      <AboutTeks />
      <Awards />
      <BranchName />
      <Courselist />
      <Customform />
      <FeaturedIn />
      <Navbar />
    </div>
  );
}
