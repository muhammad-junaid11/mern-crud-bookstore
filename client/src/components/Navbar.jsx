import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full flex justify-between h-15 px-5 items-center bg-gray-200 shadow'>
      <div className='w-[10%] flex items-center h-full'>
        <h1 className='font-bold text-zinc-800'>Logo</h1>
      </div>
      <div className='w-[50%] h-full'>
        <ul className='w-full flex gap-6 list-none items-center h-full font-medium text-zinc-800'>
          <li className='cursor-pointer'>HOME</li>
          <li className='cursor-pointer'>ABOUT</li>
          <li className='cursor-pointer'>CONTACT</li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar