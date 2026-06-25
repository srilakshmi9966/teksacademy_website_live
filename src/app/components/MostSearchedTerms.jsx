
import React from "react";
const MostSearchedTerms = ({ course, terms }) => {
    const hasHref = terms[0].href ? true : false;
    return (
        <div>
            <section className="bg-[#0E2849]">
                <div className="main_container px-4 md:px-6 xl:px-0 py-2 lg:py-4 xl:py-6 2xl:py-8 3xl:py-10">
                    <div className="">
                        {/* <h2>Most Searched Terms for {course}</h2> */}
                        <h3 className="font-inter font-medium text-[1rem] xl:text-[1.2rem] 2xl:text-[1.4rem] 3xl:text-[1.6rem] pb-2 leading-relaxed tracking-wide text-white ">Hyderabad  |  Visakhapatnam  |  Bangalore </h3>
                        {hasHref? terms.map((term, index) => (
                            <a key={index} href={term.href}>
                                <span className=" text-white cursor-pointer font-thin text-[0.8rem] lg:text-[1rem] xl:text-[1.2rem] 3xl:text-[1.4rem] hover:underline active:underline hover:underline-offset-4">{term.name} </span>
                                    {terms.length != index + 1 && <span className="p-1 text-white"> | </span>}
                               
                            </a>

                        )):
                        terms.map((term, index) => (
                            <span key={index}>
                                <span className=" text-white font-thin text-[0.8rem] lg:text-[1rem] xl:text-[1.2rem] 3xl:text-[1.4rem]">{term}
                                    {terms.length != index + 1 && <span className="p-1"> | </span>}
                                </span>
                            </span>))
                        }
                    </div>
                </div>
            </section>
        </div>
    );
};
export default MostSearchedTerms;