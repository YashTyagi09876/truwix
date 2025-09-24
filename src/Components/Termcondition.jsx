import React from 'react'
import Navbar from './Navbar'
import { useEffect } from 'react'
function Termcondition() {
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
                    <h1 className="text-2xl md:text-[62px] font-bold text-center">Terms & Conditions </h1>
                </div>
            </div>
            <div className="mt-6 space-y-6 lg:px-20 pb-6">
                <div className="w-full p-2 rounded-md flex flex-col gap-4">
                    {/* <h2 className="text-[38.85px] font-semibold text-white mb-2">Description</h2> */}
                    <p className="text-gray-300 text-[20px]">These Terms & Conditions (Terms" govern your use of Truwix's services, including but not limited to political promotion and business development solutions By accessing or using Truwix's services, you agree to be bound by these Terms. If you do not agree with any part of These Terms, you may not access or use out services 
                     </p>

                     <h2 className="text-[38.85px] font-semibold text-white mb-2">1. Scope of Services: </h2>
                    <p className="text-gray-300 text-[20px]">Truwix provides one stop solutions for political promotion and business development. Our services include strategic consulting, marketing campaigns, digital advertising, data analysis, and other related services aimed at helping clients navigate the political landscape and grow their businesses </p>
                   
                   
                    <h2 className="text-[38.85px] font-semibold text-white mb-2">2. Client Responsibilities:  </h2>
                    <p className="text-gray-300 text-[20px]">Clients must provide accurate and complete information regarding their goals, objectives, and any relevant details necessary for Truwix to dešver effective services. Clients are responsible for ensuring that they comply with all applicable laws and regulations in their use of our services. </p>
                    
                     <h2 className="text-[38.85px] font-semibold text-white mb-2">3. Intellectual Property:   </h2>
                    <p className="text-gray-300 text-[20px]">All intellectual property rights associated with Truwix's services, including but not limited to brademarks, copyrights, and proprietary methodologies, belong to Truwix. Clients may not use copy, or distribute Truwix's intellectual property without prior written consent.                     </p>
                    
                       <h2 className="text-[38.85px] font-semibold text-white mb-2">4. Confidentiality:  </h2>
                    <p className="text-gray-300 text-[20px]">Truwix and clients agree to maintain the confidentiality of any sensitive information exchanged during the course of our engagement. This includes but is not limited to business strategies, proprietary data, and any other information marked as confidential . </p>
                
                   
                    <h2 className="text-[38.85px] font-semibold text-white mb-2">5. Payment and Billing:  </h2>
                    <p className="text-gray-300 text-[20px]">Clients agree to pay Truwix for the services rendered in accordance with the agreed upon payment terms. Failure to make timely payments may result in the axis pension or termination of services. All lees and charges are non-refundable unless otherwise specified.  </p>
                
                    <h2 className="text-[38.85px] font-semibold text-white mb-2">6. Termination  </h2>
                    <p className="text-gray-300 text-[20px]">Either party may terminate the engagement with a written notice to the other party. Upon termination, clients remain responsible for any outstanding payments for services rendered up to the termination date .</p>
                
                    <h2 className="text-[38.85px] font-semibold text-white mb-2">7. Limitation of Liability: </h2>
                    <p className="text-gray-300 text-[20px]">Truwix shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with our services. including but not limited to loss of profits, revenue, or data.</p>
                
                    <h2 className="text-[38.85px] font-semibold text-white mb-2">8. Indemnification:  </h2>
                    <p className="text-gray-300 text-[20px]">Clients agree to indemnify and hold Truwix harmless from any claims, fosses, liabilities, damages, and expenses arising out of or in connection with their use of our services, including but not limited to any violation of these Term.</p>
                
                    <h2 className="text-[38.85px] font-semibold text-white mb-2">9. Governing Law and Dispute Resolution:  </h2>
                    <p className="text-gray-300 text-[20px]">These Terms shall be governed by and construed in accordance with the laws of the Republic of india. Any dispute, controversy, or claim arising out of or relating to these Terms, on the breach, termination, or invalidity thereof, shall be settled by arbitration in accordance with the Arbitration and Conciliation Act, 1996: The arbitration shall be conducted by a single arbitrator appointed by mutual agreement of the parties. If the parties fail to agree on an arbitrator, the arbitrator shall be appointed by the appropriate authority in accordance with the said Act. The seat of arbitration shall be Ghaziabad, India and the language of the arbitration shall be English. The award of the arbitrator shall be final and binding upon the parties. The courts located in Ghaziabad, Indial have exclusive jurisdiction over any disputes that are not subject to arbitration under the provision 
                    .</p>
                
                    <h2 className="text-[38.85px] font-semibold text-white mb-2">10. Amendments:  </h2>
                    <p className="text-gray-300 text-[20px]">Truwix reserves the right to amend these Terms at any time without prior notice. Any changes to these terms will be effective immediately upon posting on our website. Continued use of our services after the posting of amended Terme constitutes acceptance of such changes .</p>
                 
                    <h2 className="text-[38.85px] font-semibold text-white mb-2">11. Severability:   </h2>
                    <p className="text-gray-300 text-[20px]">If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect. 
By using Truwix's services, you acknowledge that you have read, understood, and agreed to these Terms & Conditions. If you have any questions or concerns about these terms, please contact us at in Truwix .</p>
                
                
                </div>
             <hr className='border-2 border-gray-600' />
            </div>
        </div>
    )
}

export default Termcondition