import React, { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'
import Sidebar from './Components/AdminComponents/Sidebar'
import { SUPER_ADMIN, SUB_ADMIN } from './Utils/enum'

function Admin() {
    const navigate = useNavigate()
    const [showUnauthorizedPopup, setShowUnauthorizedPopup] = useState(false)

    useEffect(() => {
        try {
            const token = localStorage.getItem("token");
            if (token) {
                const decoded = jwtDecode(token);
                
                if (decoded.role === SUPER_ADMIN) {
                    return;
                } 
                
                if (decoded.role === SUB_ADMIN) {
                    if (window.location.pathname !== '/admin-dashboard/lead-crm') {
                        setShowUnauthorizedPopup(true)
                        navigate('/admin-dashboard/lead-crm');
                    }
                } else {
                    navigate('/');
                }
            } else {
                navigate('/');
            }
        } catch (error) {
            navigate('/');
        }
    }, [navigate])

    return (
        <div className='w-full h-auto flex'>
            <Sidebar />
            <Outlet />
            
            {/* Custom Unauthorized Popup */}
            {showUnauthorizedPopup && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full">
                        <h3 className="text-xl font-bold text-red-600 mb-4">Access Denied</h3>
                        <p className="mb-6">You don't have permission to access this page.</p>
                        <div className="flex justify-end">
                            <button
                                onClick={() => setShowUnauthorizedPopup(false)}
                                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                            >
                                OK
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Admin