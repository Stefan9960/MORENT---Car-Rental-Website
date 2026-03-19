export default function Reimburse(){
    return (
    <>
        <div className="pt-7 pl-10 w-full border-l border-gray-200 shadow-md bg-white pr-11">
                            <h1 className="text-4xl ml-5 lg:ml-0 pb-8">Reimburse</h1> 
                            <div className="border ml-5 lg:ml-0 border-gray-200 rounded-lg p-6 mb-5">
                                    <p className="text-gray-500">Manage all your reimbursement needs in one place. 
                                        Choose an option below to review policies, request funds, track progress, or contact our support team for assistance.</p>
                                </div>
                            <div className="grid ml-5 lg:ml-0 grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="border border-gray-200 cursor-pointer  bg-white hover:bg-gray-200 hover:text-white rounded-lg p-6">
                                    <h1 className="text-xl flex justify-start items-center gap-3 font-semibold">Refund Policy</h1>
                                    <p className="text-gray-500 mt-6">Learn how refunds work, the conditions for reimbursement, and expected processing times. 
                                        Review the full policy to understand when and how a refund can be issued.</p>
                                </div>
                                <div className="border border-gray-200 cursor-pointer  bg-white hover:bg-gray-200 hover:text-white rounded-lg p-6">
                                    <h1 className="text-xl flex justify-start items-center gap-3 font-semibold">Request a Fund</h1>
                                    <p className="text-gray-500 mt-6">Submit a refund request for a recent reservation. 
                                        Provide your booking ID and reason, and we'll review it as quickly as possible.</p>
                                </div>
                                <div className="border border-gray-200 cursor-pointer  bg-white hover:bg-gray-200 hover:text-white rounded-lg p-6">
                                    <h1 className="text-xl flex justify-start items-center gap-3 font-semibold">Track Request Status</h1>
                                    <p className="text-gray-500 mt-6">Check the progress of your requests in real-time. 
                                        Simply enter your request ID below to see the current status, estimated completion time, and any updates from our support team. 
                                        Stay informed and never miss an important update.</p>
                                </div>
                                <div className="border border-gray-200 cursor-pointer  bg-white hover:bg-gray-200 hover:text-white rounded-lg p-6 mb-5">
                                    <h1 className="text-xl flex justify-start items-center gap-3 font-semibold">Contact Refund Support</h1>
                                    <p className="text-gray-500 mt-6">Need help with your refund? Reach out to our dedicated support team for assistance. 
                                        Provide your request details, and we'll guide you through the process to ensure your issue is resolved quickly and smoothly.</p>
                                </div>
                            </div>
                        </div>
    </>);
}