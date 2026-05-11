import React from 'react'

const NavBer = () => {
  return (
    <div className='bg-[url(src/assets/Header.png)]'>
      <div className='container flex justify-between items-center py-3'>
        <img src="src/assets/Logo.png" alt="" className=''/>
      <ul className='flex gap-5 font-medium text-white'>
        <li>Home</li>
        <li>About us</li>
        <li>schedule</li>
        <li>Blog</li>
        <li>Pages</li>
        <li>Contact us</li>
      </ul>
      <button className='bg-purple text-white rounded-full py-2 px-3 text-center font-bold text-[16px]'>join the conference</button>
      </div>
        </div>
  )
}

export default NavBer
