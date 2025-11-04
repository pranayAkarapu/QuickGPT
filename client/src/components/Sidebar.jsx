import React, { useState } from 'react'
import { useAppContext } from '../context/AppContent.jsx'
import { assets } from '../assets/assets.js';
import moment from "moment"



const Sidebar = ({isMenuOpen, setIsMenuOpen}) => {
  const { theme, chats, setSelectedChat, setTheme, user, navigate } = useAppContext();
  const [search, setSearch] = useState('');


  return (
    <div className={`flex flex-col h-screen min-w-72 p-5 dark:bg-linear-to-b from-[#242124] to-[#000000]
    border-r border-[#80609F]/30 backdrop-blur-3xl
    transition-all duration-500 max-md:absolute left-0 z-50 ${!isMenuOpen && 'max-md:-translate-x-full'}`}>
      {/* Logo */}
      <img src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark} alt="Logo" className='w-full max-w-48' />

      {/** New Chat Button */}
      <button className='flex justify-center items-center w-full py-2 mt-10 text-white bg-linear-to-r from-[#A456F7] to-[#3D81F6] text-sm rounded-md cursor-pointer'>
        <span className='mr-2 text-xl'>+</span> New Chat
      </button>

      {/** Search Conversations */}
      <div className='flex items-center gap-2 p-3 mt-4 border border-gray-400 dark:border-white/20 rounded-md'>
        <img src={assets.search_icon} alt="" className='w-4 not-dark:invert' />
        <input onChange={(e) => setSearch(e.target.value)} value={search} type="text" placeholder='Search Conversations' className='text-xs placeholder:text-gray-400 outline-none' />
      </div>

      {/** Recent Chats */}
      {chats.length > 0 && <p className='mt-4 text-sm'>Recent Chats</p>}
      <div className='flex-1 overflow-y-scroll mt-3 text-sm space-y-3'>
        {
          chats.filter((chat) => chat.messages[0] ?
            chat.messages[0]?.content.toLowerCase().includes(search.toLocaleLowerCase()) :
            chat.name.toLowerCase().includes(search.toLowerCase())).map((chat) => (
              <div onClick={()=>{navigate('/'); setSelectedChat(chat); setIsMenuOpen(false)}}
               key={chat._id} className='p-2 px-4 dark:bg-[#57317c]/10 border
            border-gray-300 dark:border-[#80609F]/15 rounded-md cursor-pointer flex justify-between group'>
                <div>
                  <p className='truncate w-full'>
                    {
                      chat.messages.length > 0 ? chat.messages[0].content.slice(0, 32) : chat.name
                    }
                  </p>
                  <p className='text-xs text-gray-500 dark:text-[#b1A6C0]'>
                    {moment(chat.updatedAt).fromNow()}
                  </p>
                </div>
                <img src={assets.bin_icon} className='hidden group-hover:block w-4 cursor-pointer not-dark:invert' alt="" />
              </div>
            ))
        }
      </div>

      {/* Community Images */}
      <div onClick={()=> {navigate('/community'); setIsMenuOpen(false)}} className='flex items-center gap-2 p-3 mt-4 border border-gray-300 
      dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all'>
        <img src={assets.gallery_icon} className='w-4.5 not-dark:invert' alt="" />
        <div className='flex flex-col text-sm'>
          <p>Community Images</p>
        </div>
      </div>

      {/* Credit Purchases Option */}
      <div onClick={()=> {navigate('/credits'); setIsMenuOpen(false)}} className='flex items-center gap-2 p-3 mt-4 border border-gray-300 
      dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all'>
        <img src={assets.diamond_icon} className='w-4.5 dark:invert' alt="" />
        <div className='flex flex-col text-sm'>
          <p>Credits : {user?.credits}</p>
          <p>Purchase credits to use QuickGPT</p>
        </div>
      </div> 

      {/* Dark Model Toggle */}
      <div className='flex items-center justify-between gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md'>
        <div className='flex items-center gap-2 text-sm'>
          <img src={assets.theme_icon} className='w-4 not-dark:invert' alt="" />
          <p>Dark Mode</p>
        </div>
        <label className='relative inline-flex items-center cursor-pointer'>
          <input onChange={()=>setTheme(theme === 'dark' ? 'light' : 'dark')} 
          type="checkbox" className='sr-only peer' checked={theme === 'dark' } readOnly/>
          <div className='relative w-11 h-6 bg-gray-400 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:content-[""] after:absolute after:top-0.5 after:start-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600'>
          </div>
        </label>
      </div>

      {/** User Account */} 
      <div className='flex items-center gap-3 p-3 mt-4 border border-gray-300 
      dark:border-white/15 rounded-md cursor-pointer group'>
        <img src={assets.user_icon} className='w-7 rounded-full' alt="" />
        <p className='flex-1 text-sm dark:text-primary truncate'>{user ? user.name : 'Login your account'}</p>
        {user && <img src={assets.logout_icon} className='h-5 cursor-pointer hidden not-dark:invert group-hover:block'/>}
      </div>
      <img onClick={()=>setIsMenuOpen(false)} src={assets.close_icon} className='absolute top-3 right-3 w-5 h-5 cursor-pointer
      md:hidden not-dark:invert' alt="" />    
    </div>
  )
}

export default Sidebar
 