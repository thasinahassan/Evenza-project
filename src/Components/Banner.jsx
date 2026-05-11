import React from 'react'
import { FaPlay } from "react-icons/fa";




const Banner = () => {
  return (
    <div className='bg-[url(src/assets/Banner.png)] bg-cover place-content-center'>
      <div className='container mx-auto'>
          <div className='flex gap-4 items-center place-content-center pt-62.5 py-2.5'>
          <div className='flex items-center'>
            <img src="src/assets/Border (1).png" alt="" />
            <img src="src/assets/Border (2).png" alt="" />
            <img src="src/assets/Border.png" alt="" />
          </div>
          <p className='text-white'>Ideas that spark change.</p>
        </div>

        <div className='place-content-center items-center'>
          <h1 className='text-[76px] text-white font-extrabold text-center'>Connecting Minds to Shape Tomorrow's Big Ideas</h1>
          <p className='text-white text-center pt-3.75 w-183.25 h-11.5 mx-auto'>Experience a powerful gathering of visionaries, creators, and industry experts united by one goal— exchanging ideas that spark growth, innovation, and meaningful change.</p>
        </div>

        <div className='flex gap-10 items-center place-content-center pt-13'>
          <button className='py-3.5 px-6 text-white rounded-full bg-purple font-bold'>Explore Schedule</button>
          <div className='flex gap-4.75 items-center'>
            <button className='p-2.5 bg-purple rounded-full'>  <FaPlay className='text-white' /></button>
            <h1 className='text-white font-bold'>Watch Video</h1>
          </div>
        </div>
        <div className='items-center place-content-center'>
          <h1 className='text-white font-bold text-[20px] text-center pt-15'>Upcoming Speaker Reveal - Don't Miss Out</h1>

          <ul className='text-white flex gap-7.5 text-center items-center place-content-center pt-10 pb-37.5'>
            <li className='place-content-center bg-white/10 backdrop-blur-[20px] w-31.25 h-30 rounded-[20px]'>
              <h1 className='font-bold text-[40px]'>202</h1>
              <p className='text-[16px]'>Days</p>
            </li>
            <li className='place-content-center bg-white/10 backdrop-blur-[20px] w-31.25 h-30 rounded-[20px]'>
              <h1 className='font-bold text-[40px]'>08</h1>
              <p className='text-[16px]'>Hours</p>
            </li>
            <li className='place-content-center bg-white/10 backdrop-blur-[20px] w-31.25 h-30 rounded-[20px]'>
              <h1 className='font-bold text-[40px]'>13</h1>
              <p className='text-[16px]'>Minutes</p>
            </li>
            <li className='place-content-center bg-white/10 backdrop-blur-[20px] w-31.25 h-30 rounded-[20px]'>
              <h1 className='font-bold text-[40px]'>14</h1>
              <p className='text-[16px]'>Second</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Banner
