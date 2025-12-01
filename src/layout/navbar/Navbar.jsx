import React from 'react'
import imageAvatar from '../../assets/profile.jpg'
const Navbar = ({active, setActive}) => {

    const menuItems = [
        { key: 'Dashboard', link: '/dashboard', label: 'Dashboard' },
        { key: 'Calendar', label: 'Calender' }, 
        { key: 'Progress', label: 'Progress' },
        { key: 'Projects', label: 'Projects' },
        { key: 'Activities', label: 'Activities' },
        { key: 'More', label: 'More' }
    ]

    return (
        <div className="bg-gray-900 text-white flex justify-between items-center px-6 py-4"> 
            <ul className="flex justify-center gap-9 font-semibold flex-1"> 
                {menuItems.map((item) => (
                    <li key={item.key}>
                        <a
                            href=""
                            className={`${
                                active === item.key
                                    ? 'text-green-500 border-b-2 border-green-500 pb-1' 
                                    : ''
                            } hover:text-green-300 transition-colors`}
                            onClick={(e) => {
                                e.preventDefault()
                                setActive(item.key)
                            }}
                        >
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>
            <div className="flex items-center gap-3"> 
                <button className="text-gray-400 hover:text-white transition-colors text-xl">✕</button> 
                <button className="text-gray-400 hover:text-white transition-colors relative text-xl"> 
                    🔔
                  
                </button>
                <button className="text-gray-400 hover:text-white transition-colors text-xl">🔍</button> 
                <img src={imageAvatar} alt="User" className="w-8 h-8 rounded-full" /> 
            </div>
        </div>
    )
}

export default Navbar