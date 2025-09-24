import React from 'react'
import Navbar from '../Components/Navbar'
import { useEffect } from 'react'
import Footer from '../Components/Footer';
function Privacy() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return (
        <div className='w-full h-auto bg-gray-900 '>
            <div className="pt-6 relative z-50">
                <Navbar />
            </div>
            <div className=" text-white  p-6 flex justify-center ">
                <div className="max-w-3xl w-full">
                    <h1 className="text-2xl md:text-[62px] font-bold text-center">Privacy Policy </h1>
                </div>
            </div>
            <div className="mt-6 space-y-6 lg:px-20 pb-6">
                <div className="w-full p-2 rounded-md flex flex-col gap-4">
                    {/* <h2 className="text-[38.85px] font-semibold text-white mb-2">Description</h2> */}
                    <p className="text-gray-300 text-[20px]">Thank you for choosing Truwix  ('we", "us", or "our"). This Privacy Policy is intended to inform you about how we collect, use, and disclose information when you use our services, including our website, and any other products or services provided by Truwix collectively, the "Services
                        By accessing or using our Services, you agree to the terms of this Privacy Policy. If you do not agree with this Privacy Policy, please do not use our Services
                    </p>

                    <h2 className="text-[38.85px] font-semibold text-white mb-2">1. Information We Collect  </h2>
                    <p className="text-gray-300 text-[20px]"> We Collect dress, postal address, phone number, and any other information you provide to us. We collect information from you when you use our Services, including:
                        Personal Information: This may include your name, email ad</p>
                    <p className="text-gray-300 text-[20px]"> <span className='text-[25px] text-white underline'>Usage Information:-</span> We collect information about how you use our Services, such as the pages you visit, the features you use, and the actions you take. </p>
                    <p className="text-gray-300 text-[20px]">Device Information. We collect information about the device you use to access our Services, such as your device type, operating system, and browsel type. </p>

                    <p className="text-gray-300 text-[20px]"> <span className='text-[25px] text-white underline'>Log Data:-</span> When you use our Services, our servers automatically record certain information, including your IP address, access times, and other diagnostic data.  </p>

                    <h2 className="text-[38.85px] font-semibold text-white mb-2">2. How We Use Your Information  </h2>
                    <p className="text-gray-300 text-[20px]">We may use the information we collect for various purposes, including:
                        Providing and improving our Services
                        Communicating with you, including responding to your inquiries and providing customer support
                        Personalizing your experience and delivering content tailored to your interests:
                        Analyzing trends, administering our Services, and diagnosing technical issues
                        Detecting and preventing fraud and ensuring the security of our Services
                        Complying with legal obligations and enforcing our Terms of Service.
                    </p>

                    <h2 className="text-[38.85px] font-semibold text-white mb-2">3. Information Sharing and Disclosure   </h2>
                    <p className="text-gray-300 text-[20px]">We may share your information with third parties in the following circumstances
                        With service providers: We may share your information with third party service providers who help to operate our Services, such as hosting providers, payment processors, and analytics providers.
                        With business partners We may share your information with our business partners to offer you products or services that may be of interest to you.
                    </p>
                    <p className="text-gray-300 text-[20px]">For legal purposes: We may disclose your information in response to a subpoena, court order, or other legal request, or to protect our rights, property. or safety, or the rights, property, or safety of others.</p>
                    <p className="text-gray-300 text-[20px]">In connection with a merger, acquisition or sale of assets: if we are involved in a merger, acquisition, financing, or sale of assets, your information may be transferred as part of that transaction.</p>
                    
                    
                   
                   
                    <h2 className="text-[38.85px] font-semibold text-white mb-2">4. Data Security  </h2>
                    <p className="text-gray-300 text-[20px]">We take reasonable measures to protect the information we collect from loss, misuse, and unauthorized access, disclosure, alteration, and destruction.  </p>


                    <h2 className="text-[38.85px] font-semibold text-white mb-2">5. Your Choices   </h2>
                    <p className="text-gray-300 text-[20px]">You can choose not to provide certain information to us, but please note that this may limit your ability to use certain features of our Services.  </p>

                    <h2 className="text-[38.85px] font-semibold text-white mb-2">6. Changes to this Privacy Policy  </h2>
                    <p className="text-gray-300 text-[20px]">We may update this Privacy Policy from time to time. If we make material changes, we will notify you by posting the updated Privacy Policy on this page .</p>

                    <h2 className="text-[38.85px] font-semibold text-white mb-2">7. Contact Us  </h2>
                    <p className="text-gray-300 text-[20px]">Truwix shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with our services. including but not limited to loss of profits, revenue, or data <span className='underline  text-blue-700'>info@truwix.com.</span></p>
                    <p className="text-gray-300 text-[20px]">By using our Services, you consent to the collection, use, and disclosure of your information as described in this Privacy Policy. </p>
                    
                  

                </div>
                <hr className='border-2 border-gray-600' />
            </div>
     <Footer/>
        </div>
    )
}

export default Privacy