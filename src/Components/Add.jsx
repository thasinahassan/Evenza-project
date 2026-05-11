import React from 'react'

const Add = () => {
  return (
    <div className=''>
      <ul className='text-white bg-purple flex gap-7.5 h-20.25 place-content-center'>
        <li className='flex gap-7.5 items-center'>
            <img src="src/assets/feedback.png" alt="" className='bg-white' />
            <h1 className='text-[30px] font-bold'>Latest Update</h1>
        </li>
        <li className='flex gap-7.5 items-center'>
            <img src="src/assets/feedback.png" alt="" className='bg-white' />
            <h1 className='text-[30px] font-bold text-white'>New Announcements</h1>
        </li>
        <li className='flex gap-7.5 items-center'>
            <img src="src/assets/feedback.png" alt="" className='bg-white' />
            <h1 className='text-[30px] font-bold'>Workshop Alerts</h1>
        </li>
        <li className='flex gap-7.5 items-center'>
            <img src="src/assets/feedback.png" alt="" className='bg-white' />
            <h1 className='text-[30px] font-bold'>Live Notices</h1>
        </li>
        <li className='flex gap-7.5 items-center'>
            <img src="src/assets/feedback.png" alt="" className='bg-white' />
            <h1 className='text-[30px] font-bold'>Event Countdown</h1>
        </li>
      </ul>
    </div>
  )
}

export default Add
