import React from 'react'
const privacy = 'https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/privacy.webp';
import Image from 'next/image';
export default function Privacypolicy() {
    return (
        <>
            <div className='main_container'>
                <div className='flex sm:text-2xl bg-[#eee] font-bold justify-center mt-6 mb-8 p-4'>Privacy Policy</div>
                <Image className='mb-7 w-full bg-green-200' width={1000} height={1000} src={privacy} alt='Privacy Policy image' />
                <div className='grid gap-5'>
                    <div className='grid gap-5' >
                        <div className='font-bold text-[#221638] text-xl'>1. Information Collection:</div>
                        <div className=' text-[#606060] flex text-justify pl-4' > We collect personal details such as name, email address, phone number, and other contact information when users enroll in our courses or submit forms on our website, social media pages, or advertising platforms like Meta (Facebook/Instagram).</div>
                    </div>

                    <div className='grid ' >
                        <div className='font-bold text-[#221638] text-xl pt-5'>2. Use of Information:</div>
                        <div className=' text-[#606060] pl-4 pt-5'> The collected information is used to: </div>
                        <div className='pl-7 text-[#606060]'>a. Share course-related updates and schedules</div>
                        <div className='pl-7 text-[#606060]'>b. Provide learning materials and certification</div>
                        <div className='pl-7 text-[#606060]'>c. Respond to inquiries and support requests </div>
                        <div className='pl-7 text-[#606060]'>d. It is necessary to deliver services via authorized platforms (e.g., CRM, LMS tools) 

 </div>
                    </div>

                    <div className='grid gap-5' >
                        <div className='font-bold text-[#221638] text-xl'>3. Consent for Advertising Platforms:</div>
                        <div className=' text-[#606060] pl-4'>
By submitting your information through forms (including Meta Lead Ads), you consent to the use of that data to contact you regarding our services. Your data will only be used for the purpose specified in the form.
                        </div>
                    </div>
                  <div className='grid gap-5' >
                        <div className='font-bold text-[#221638] text-xl'>4. Information Sharing:</div>
                        <div className=' text-[#606060] pl-4'> We do not share your personal data with third parties unless: 
                        <div className='pl-7'>a. You have given explicit permission</div>
                        <div className='pl-7'>b. Required by law or legal obligations </div>
                        <div className='pl-7'>c. Respond to inquiries and support requests </div>
                        </div>
                    </div>
                    <div className='grid gap-5' >
                        <div className='font-bold text-[#221638] text-xl'>5. Cookies:</div>
                        <div className=' text-[#606060] pl-4'>Our website uses cookies to enhance user experience and collect analytical data. You may disable cookies in your browser settings if you prefer not to be tracked. </div>
                    </div>

                    <div className='grid gap-5' >
                        <div className='font-bold text-[#221638] text-xl'>6. Data Retention:</div>
                        <div className=' text-[#606060] pl-4'> We retain personal data only as long as necessary to fulfill the purpose for which it was collected, or until a deletion request is submitted by the user.</div>
                    </div>
                      <div className='grid gap-5' >
                        <div className='font-bold text-[#221638] text-xl'>7. Policy Updates:</div>
                        <div className=' text-[#606060] pl-4'> Teks Academy reserves the right to modify this privacy policy at any time. Any changes will be posted on our official platforms without prior notice</div>
                    </div>
                    <div className='grid gap-5' >
                        <div className='font-bold text-[#221638] text-xl'>8. Contact Us:</div>
                        <div className=' text-[#606060] pl-4'> For any questions or concerns about our privacy practices, please contact us at: Email: support@teksacademy.com </div>
                    </div>
                    {/* <div className='grid gap-5 text-[#221638] text-xl' >
                        <div className='font-bold'>7. Modification:</div>
                        <div className=' text-[#606060]'>&nbsp;&nbsp;&nbsp;We reserve the right to modify this privacy policy at any time without prior notice.</div>
                    </div> */}

                    <div className='flex p-5 mb-40 sm:text-lg bg-[#e6f2f5]'>
                        <div>NOTE:</div>
                        <div>By enrolling in our coaching center, you acknowledge that you have read, understood, and agree to abide by our terms and conditions and privacy policy.</div>
                    </div>
                </div>

            </div>
        </>
    )
}
