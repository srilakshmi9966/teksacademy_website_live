import React from 'react'
const terms = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/terms.webp'
import Image from 'next/image';
export default function termsofservice() {
    return (
        <>
            <div className='main_container'>
                <div className='flex sm:text-2xl bg-[#eee] font-bold justify-center mt-6 mb-8 p-4'>Terms & Conditions</div>
                <Image className='mb-7 w-full' width={800} height={800} src={terms} alt='Terms & Conditions image' />
                <div className='grid gap-5'>
                    <div className='grid gap-5 px-6' >
                        <div className='font-bold text-[#221638] text-xl'>Admission:</div>
                        <div className='grid text-[#606060]' >
                            <ul className="list-disc pl-4 space-y-3">
                                <li className='pl-2'>The eligibility criteria for each course will be clearly communicated to the students before admission, and students must provide all required documents and information during the admission process.</li>
                                <li className='pl-2'>Admission will be confirmed only after the completion of all formalities and payment of full fees.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Fee:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>Fees for each course will be clearly communicated to the students before admission, and they are non-refundable except in case of course cancellation by the center or extenuating circumstances that prevent the student from continuing the course, in both the cases payment will be refunded after deductions.</li>
                                <li className='pl-2'>No Course Fee adjustment will be allowed from one course to another course.</li>
                                <li className='pl-2'>No Course Fee adjustment will be allowed from one student to another student.</li>
                                <li className='pl-2'>Any request for Course Fee adjustment will not be entertained by the coaching center under any circumstances.</li>
                                <li className='pl-2'>All Course Fees are non-transferable and non-refundable.</li>
                                <li className='pl-2'>Students are advised to choose their courses carefully and make sure that they are fully committed to the course before paying the Course Fee.</li>
                                <li className='pl-2'>In case a student is unable to complete the course due to valid reasons, the Course Fee will not be refunded or adjusted against any other course.</li>
                                <li className='pl-2'>Late payment of fees may attract additional charges as per the center’s policy.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Course Material:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>The course material and digital goods provided by the coaching center is copyrighted and cannot be reproduced or used for commercial purposes without permission.</li>
                                <li className='pl-2'>Any damage or loss of course material will be the responsibility of the student and may attract additional charges for extra material copy as per the center’s policy.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Attendance:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>Regular attendance is essential for successfully completing the course and obtaining a certificate.</li>
                                <li className='pl-2'>Students must inform the center in advance if they are unable to attend a class due to valid reasons such as illness or emergencies.</li>
                                <li className='pl-2'>Make-up classes may be arranged at the discretion of the center and subject to availability of resources.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Conduct:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>Students must conduct themselves respectfully towards the center staff, fellow students, and the center’s property.</li>
                                <li className='pl-2'>Any form of harassment, discrimination, or bullying will not be tolerated and may lead to immediate expulsion from the center.</li>
                                <li className='pl-2'>The use of drugs or alcohol within the center’s premises is strictly prohibited and may lead to immediate expulsion from the center.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Examinations:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>The examination schedule and format will be communicated to the students in advance.</li>
                                <li className='pl-2'>Students must adhere to the rules and regulations of the examination, and any deviation may lead to disqualification or cancellation of the examination.</li>
                                <li className='pl-2'>Students must return all examination papers and materials to the center after the examination is over.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Certification:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>The certificate will only be awarded to students who successfully complete the course as per the center’s criteria.</li>
                                <li className='pl-2'>The certificate does not guarantee employment or acceptance into any institution.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Liability:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc pl-4 space-y-3">
                                <li className='pl-2'>The center may revise its policies, rules and regulations, course structure, fees, timings, or any other aspect of the coaching center from time to time without prior notice to the students.</li>
                                <li className='pl-2'>The revised policies will be applicable to all existing and new students.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Dispute Resolution:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc pl-4 space-y-3">
                                <li className='pl-2'>Any dispute arising out of or related to these terms and conditions shall be resolved amicably through mutual discussion and agreement between the coaching center and the student.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Termination of Admission:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>The center reserves the right to terminate the admission of any student at any time, without assigning any reason.</li>
                                <li className='pl-2'>In such cases, the center may refund a portion of the fees that completely depends on centers decision and on the duration of the course completed by the student and the center’s policy.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Placement Guarantee:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>The center does not provide any placement guarantee to the students but may assist them in finding suitable job opportunities through guidance, counseling, and if any recommendations.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Using ID card:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>Each student will be issued an identification card (ID card) by the coaching center, and it must be carried by the student at all times while attending classes or any other activities conducted by the center.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Copying Institute Content:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>Copying or distributing any of the coaching center’s course material, including lectures, notes, presentations, or any other content, is strictly prohibited Any violation of this rule may lead to immediate expulsion from the center and legal action may be taken against the student.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Absconding:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>Absconding, or leaving the coaching center without informing the center authorities, is not permitted. In case a student wishes to discontinue the course, they must inform the center in writing and complete all formalities as required.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Attendance and Absence:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>Regular attendance is important for the successful completion of the course.</li>
                                <li className='pl-2'>Students must inform the center in advance if they are unable to attend a class due to valid reasons such as illness or emergencies.</li>
                                <li className='pl-2'>If a student is absent for 3 consecutive days without intimation, their admission may be terminated without refund.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Teaching Staff:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>While the center will endeavor to provide training with a specific teaching staff, there is no commitment to do so.</li>
                                <li className='pl-2'>The center reserves the right to assign trainers on the basis of availability, and students cannot demand a specific trainer.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Course Fees:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>The Course Fees may vary from student to student, based on their merit and other relevant factors as determined by the center.</li>
                                <li className='pl-2'>The center reserves the right to change the Course Fees at any time without prior notice.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Course Curriculum:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4 space-y-3">
                                <li className='pl-2'>The center reserves the right to update the course curriculum as per its requirements, without any prior notice to the students.</li>
                                <li className='pl-2'>Students are expected to keep themselves updated with any changes in the course curriculum.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Course Duration:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>The course duration may vary from batch to batch, depending on factors such as student’s attendance, training methodology, and other relevant factors as determined by the center.</li>
                                <li className='pl-2'>The center reserves the right to change the course duration at any time without prior notice.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Paid Internship Support:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>The coaching center may assist students in finding suitable paid internships based on their skills and interests.</li>
                                <li className='pl-2'>The coaching center will not guarantee any specific internship or job placement.</li>
                                <li className='pl-2'>The coaching center may charge a separate fee for providing internship support services.</li>
                                <li className='pl-2'>The coaching center will not be liable for any issues or disputes that arise between the student and the internship provider</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Project Assignment:</div>
                        <div className=' text-[#606060]' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>The coaching center will provide practice projects to the students for their learning and skill development.</li>
                                <li className='pl-2'>The projects assigned may be either live or previous completed projects, depending on availability and suitability.</li>
                                <li className='pl-2'>Students must complete the project within the given time frame and submit it to the center for evaluation.</li>
                            </ul>
                        </div>
                        <div className='font-bold text-[#221638] text-xl'>Intellectual Property:</div>
                        <div className=' text-[#606060] mb-32' >
                            <ul className="list-disc  pl-4  space-y-3">
                                <li className='pl-2'>All intellectual property created by students during the live project or internship will belong to the student.</li>
                                <li className='pl-2'>The coaching center may use such intellectual property for promotional or educational purposes with the student’s consent.</li>
                                <li className='pl-2'>The coaching center will not claim any ownership rights over the student’s intellectual property.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
