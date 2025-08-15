import { useNavigate } from 'react-router-dom';
import {HiHome,HiPlusCircle,HiInformationCircle,HiPhone,HiCog,HiLogout,} from "react-icons/hi";
import { Link } from 'react-router-dom';

const DonarSidebar = ({isOpen, onClose }) => {
    const navigate=useNavigate();
    const iconClass = "text-green-600 text-xl";
    const handlelogout=()=>{
        localStorage.removeItem('accessToken')
        navigate('/')
    }
  return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/30 z-40 md:hidden"
                    onClick={onClose}
                ></div>
            )}
            <aside
                className={`fixed top-0 left-0 h-screen w-64 z-50 transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
            >
                <div className="w-2 bg-green-400"></div>
                <div className="flex flex-col h-full bg-white/90 backdrop-blur-md shadow-lg">
                    <div className="flex-1 p-6 overflow-y-auto flex flex-col justify-between">
                        <div>
                            <Link
                                to="/"
                                onClick={onClose}
                                className="mb-10 flex items-center space-x-3"
                            >
                                <span className="text-xl font-semibold text-green-800">
                                    HopeBridge
                                </span>
                            </Link>
                            <nav className="flex flex-col gap-5 text-lg font-semibold text-gray-800">
                                <a
                                    href="/dashboard"
                                    onClick={onClose}
                                    className="hover:text-green-600 flex items-center gap-3"
                                >
                                    <HiHome className={iconClass} />
                                    <span>Dashboard</span>
                                </a>
                                <a
                                    href="/add-donation"
                                    onClick={onClose}
                                    className="hover:text-green-600 flex items-center gap-3"
                                >
                                    <HiPlusCircle className={iconClass} />
                                    <span>Add Donation</span>
                                </a>
                                <a
                                    href="/about"
                                    onClick={onClose}
                                    className="hover:text-green-600 flex items-center gap-3"
                                >
                                    <HiInformationCircle className={iconClass} />
                                    <span>About</span>
                                </a>
                                <a
                                    href="/contact"
                                    onClick={onClose}
                                    className="hover:text-green-600 flex items-center gap-3"
                                >
                                    <HiPhone className={iconClass} />
                                    <span>Contact Us</span>
                                </a>
                                <a
                                    href="#settings"
                                    onClick={onClose}
                                    className="hover:text-green-600 flex items-center gap-3"
                                >
                                    <HiCog className={iconClass} />
                                    <span>Settings</span>
                                </a>
                            </nav>
                        </div>

                        {/* Logout at bottom */}
                        <div className="p-4 border-t border-gray-300">
                            <a
                                onClick={handlelogout}
                                className="flex items-center gap-3 text-lg font-semibold text-green-600 hover:text-green-700 cursor-pointer"
                            >
                                <HiLogout className={iconClass} />
                                <span>Logout</span>
                            </a>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default DonarSidebar
