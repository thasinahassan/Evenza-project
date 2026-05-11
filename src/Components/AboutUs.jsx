import React from 'react'

const AboutUs = () => {
  return (
    <div className='pt-25 pb-25'>
      <div className='container flex items-center gap-45.5'>
        <div>
          <div className='relative'>
            <img src="src/assets/Figure → about-us-image.jpg.png" alt="" />
            <img src="src/assets/Overlay+Shadow.png" alt="" className='absolute top-17 left-55' />

            <div className='relative pt-10'>
              <img src="src/assets/years-experience-circle.svg fill.png" alt="" />
              <img className='absolute top-32 left-18' src="src/assets/Heading 2 → 25+.png" alt="" />
            </div>
          </div>
        </div>

        <div className='w-190.25 h-167.5'>
          <div className='flex items-center gap-1.5'>
            <img src="src/assets/Background (1).png" alt="" />
            <h1 className='text-[14px] font-semibold'>About Us</h1>
          </div>
          <h1 className='text-[48px] font-semibold pt-3.5 pb- 5.5 leading-13'>
            Uncover our mission & purpose
            behind this event
          </h1>
          <p className='text-[18px] text-[#737681] leading-6.25'>Discover the vision that drives this event—a commitment to bringing together innovators,
            leaders, and changemakers to share knowledge, spark inspiration, and create meaningful
            connections.</p>
          <ul className='flex gap-42.5 place-content-center bg-[#f6f6f7] my-10.5 py-7.5 rounded-[20px] text-[16px] font-bold'>
            <li>Our Mission</li>
            <li>Our Vission</li>
            <li>Our Goal</li>
          </ul>
          <p className='text-[17px] text-[#737681]'>Our vision is to build a global community where collaboration fuels innovation we aim encourage
            fresh thinking, spark inspiring dialogues, and create a space.</p>

          <div className='flex py-10.5'>
            <div className='flex items-center gap-3.75'>
              <img src="src/assets/Background (7).png" alt="" />
              <h1 className='text-[20px] font-bold'>Receive real-time event
                updates.</h1>
            </div>
            <div className='flex items-center gap-3.75'>
              <img src="src/assets/Background (2).png" alt="" className='w-14.5 h-14.5' />
              <h1 className='text-[20px] font-bold'>
                Receive real-time event
                updates.
              </h1>
            </div>
          </div>

          <div className='flex gap-7.5 border-t-2 pt-10.5 border-[#dedede]'>
            <button className='text-white py-3.5 px-6 bg-purple rounded-full'>Learn More About</button>

            <div className='flex gap-3.75'>
              <img src="src/assets/Background (3).png" alt="" />
              <div>
                <h1 className='text-[20px] font-bold'>Call Now!</h1>
                <p className='text-[16px] text-[#737681] w-47.5'>+00 123 456 789</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
