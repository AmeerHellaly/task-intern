import React, { useState } from 'react'

const Content = ({active}) => {
    const [activate, setActivate] = useState('Current') 
    
    const menuItems = [
        { key: 'Dashboard', label: 'Dashboard' },
        { key: 'Calendar', label: 'Calender' }, 
        { key: 'Progress', label: 'Progress' },
        { key: 'Projects', label: 'Projects' },
        { key: 'Activities', label: 'Activities' },
        { key: 'More', label: 'More' }
    ]
    
    const menu = [
        { key: 'Current', label: 'Current' },
        { key: 'Recommended', label: 'Recommended' }, 
        { key: 'Finished', label: 'Finished' },
        { key: 'Invitations', label: 'Invitations' },
        { key: 'Code Review', label: 'Code Review' }
    ]
    
    const projectData = {
        Current: [
            {
                title: 'C2 Simple Bash Utils',
                xp: '800 XP',
                description: 'Please subscribe to the project',
                status: 'Registered 0',
                icon: '⏰' 
            },
            {
                title: 'DS Bootcamp Part1',
                xp: '750 XP',
                description: 'In this project you will learn and develop...',
                status: 'In progress 2',
                icon: '⏰'
            }
        ],
        Recommended: [
            { title: 'Project 1', xp: '500 XP', description: 'وصف...', status: 'Recommended', icon: '⭐' }
        ],
        Finished: [
            {
                title: 'C2 Simple Bash Utils',
                xp: '800 XP',
                description: 'Please subscribe to the project',
                status: 'Registered 0',
                icon: '⏰' 
            },
            {
                title: 'DS Bootcamp Part1',
                xp: '750 XP',
                description: 'In this project you will learn and develop...',
                status: 'In progress 2',
                icon: '⏰'
            },
            {
                title: 'C2 Simple Bash Utils',
                xp: '800 XP',
                description: 'Please subscribe to the project',
                status: 'Registered 0',
                icon: '⏰' 
            },
            {
                title: 'DS Bootcamp Part1',
                xp: '750 XP',
                description: 'In this project you will learn and develop...',
                status: 'In progress 2',
                icon: '⏰'
            }
        ],
        Invitations: [],
        'Code Review': [
            {
                title: 'Project for Review',
                xp: '600 XP',
                description: 'Please submit the project for review',
                status: 'Reviewed 0',
                icon: '👀'
            }
        ]
    };
    
    const currentProject = projectData[activate] || []
    const activeItem = menuItems.find(itm => itm.key === active);
    
    return (
        <div>
            <div>
                <main>
                    {activeItem && (
                        <h1 className='text-center mt-5 text-white font-bold text-3xl'>
                            {activeItem.label}
                        </h1>
                    )}
                    
                   
                   
                        <div className="relative pb-6"> 
                            <ul className='flex justify-center gap-9 mt-8 text-white font-semibold px-5 relative z-10 pb-0'>
                                {menu.map((itm) => (
                                    <li key={itm.key} className="relative">
                                        <a 
                                            href="" 
                                            className={`
                                                block py-2 px-3 transition-colors relative z-20 ${
                                                    String(activate) === itm.key  
                                                        ? 'text-green-500 border-b-2 border-green-500 -mb-3 bg-gray-900'
                                                        : 'hover:text-green-300'
                                                }`}   
                                            onClick={(e) => {
                                                e.preventDefault()
                                                setActivate(itm.key)
                                            }} 
                                        >
                                            {itm.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <div className='w-full h-0.5 bg-slate-600 bg-opacity-20 absolute bottom-5.5 left-0 right-0 z-0'></div>
                        </div>
                    
                    
                    <div className='p-6 grid grid-cols-3 gap-6'>      
                        {currentProject.map((project, index) => (
                            
                            activate === 'Finished' ? (
                                <div key={index} className="w-full bg-gray-900 rounded-lg p-4 mt-5 shadow-lg h-64 border border-white"> 
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="bg-purple-600 px-2 text-white py-1 rounded text-xs">{project.status}</span>
                                    </div>
                                    <h3 className="font-semibold text-sm mb-1 text-white">{project.title}</h3>
                                    <p className="text-xs text-purple-400 mb-2">{project.xp}</p>
                                    <p className="text-xs text-gray-400 mb-3">{project.description}</p>
                                    <div className="flex justify-between text-xs text-gray-500">
                                        <span className="text-xl">{project.icon} 80 hours</span> 
                                    </div>
                                </div>
                            ) : (
                                <div key={index} className='h-64 w-full p-3 bg-gray-800 rounded-lg border border-white'>
                                    <span className="text-white p-5 font-bold text-xl">{project.status}</span>
                                    <div className="w-full bg-gray-900 rounded-lg p-4 mt-5 shadow-lg">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="bg-purple-600 px-2 text-white py-1 rounded text-xs">{project.status}</span>
                                        </div>
                                        <h3 className="font-semibold text-sm mb-1 text-white">{project.title}</h3>
                                        <p className="text-xs text-purple-400 mb-2">{project.xp}</p>
                                        <p className="text-xs text-gray-400 mb-3">{project.description}</p>
                                        <div className="flex justify-between text-xs text-gray-500">
                                            <span className="text-xl">{project.icon} 80 hours</span> 
                                        </div>
                                    </div>
                                </div>
                            )
                        ))}
                        
                        {currentProject.length < 3 && (
                            Array.from({ length: 3 - currentProject.length }).map((_, i) => (
                                <div key={`empty-${i}`} className="bg-gray-800 relative rounded-lg p-4 shadow-lg opacity-50 h-64 border border-white"> 
                                    <p className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white">please submit the project review</p>
                                </div>
                            ))
                        )}
                    </div>
                </main>
            </div>
        </div>
    )
}

export default Content