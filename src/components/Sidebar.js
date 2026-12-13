import React from 'react';
import { Link } from 'react-router-dom';

export const Sidebar = ({ isOpen }) => {
  const mainLinks = [
    { name: 'Asosiy', path: '/', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { name: 'Shorts', path: '/shorts', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { name: 'Obunalar', path: '/subscriptions', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
  ];

  const userLinks = [
    { name: 'Tarix', path: '/history', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    { name: 'Yoqqan videolar', path: '/liked', icon: 'M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5' },
  ];

  return (
    <aside className={`${isOpen ? 'w-60' : 'w-20'} bg-white h-[calc(100vh-56px)] sticky top-14 overflow-y-auto px-3 py-2 transition-all duration-200 border-r border-gray-100 select-none shrink-0`}>
      <div className="space-y-1">
        {mainLinks.map((item, index) => (
          <Link
            to={item.path}
            key={index}
            className={`flex ${isOpen ? 'flex-row items-center gap-5 px-3 py-2.5' : 'flex-col items-center justify-center py-3 gap-1'} rounded-xl cursor-pointer hover:bg-gray-100 text-gray-700`}
          >
            <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d={item.icon}></path>
            </svg>
            <span className={`${isOpen ? 'text-sm' : 'text-[10px]'} truncate`}>{item.name}</span>
          </Link>
        ))}
      </div>

      {isOpen && (
        <>
          <hr className="my-3 border-gray-200" />
          <div className="px-3 py-1.5 font-semibold text-base flex items-center gap-2">
            <span>Siz</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </div>
          <div className="space-y-1 mt-1">
            {userLinks.map((item, index) => (
              <Link
                to={item.path}
                key={index}
                className="flex items-center gap-5 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-gray-100 text-gray-700"
              >
                <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d={item.icon}></path>
                </svg>
                <span className="text-sm truncate">{item.name}</span>
              </Link>
            ))}
          </div>
        </>
      )}
    </aside>
  );
};