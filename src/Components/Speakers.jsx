import React from 'react'

const Speakers = () => {
    return (
        <div>
            <div className='container'>

                <div>
                    <div className='flex gap-2.25 items-center justify-center pt-25'>
                        <img src="src/assets/Background (1).png" alt="" />
                        <h1 className='text-[14px] font-bold'>Our Speakers</h1>
                    </div>

                    <h1 className='text-[48px] font-bold  items-center place-content-center text-center'>Introducing the expert speakers
                      <br />joining our event</h1>
                </div>


                <div className='flex pt-20 gap-7.5'>

                    <div className='w-117.5  bg-[#eaedf8] place-content-center rounded-[20px]'>
                        <img src="src/assets/Figure → faqs-image.jpg.png" alt="" className='w-112.5 h-127 items-center left-2.5 pt-2.5 px-2.5' />
                        <div className='flex gap-39.75 items-center px-10 '>
                           <div className=''>
                             <h1 className='text-[20px] font-bold pt-7'>Sophia Rodrigues</h1>
                            <p className='pt-2.75 pb-8 '>Global Marketing Director</p>
                           </div>
                            <img src="src/assets/Link (2).png" alt="" className='' />
                        </div>
                    </div>

                     <div className='w-117.5  bg-[#eaedf8] place-content-center rounded-[20px]'>
                        <img src="src/assets/Figure → speaker-2.jpg.png" alt="" className='w-112.5 h-127 items-center left-2.5 pt-2.5 px-2.5' />
                        <div className='flex gap-37.5 items-center px-10 '>
                           <div className=''>
                             <h1 className='text-[20px] font-bold pt-7'>Jacob Jones</h1>
                            <p className='pt-2.75 pb-8 '>Lead AI Research Scientist</p>
                           </div>
                            <img src="src/assets/Link (2).png" alt="" className='' />
                        </div>
                    </div>

                     <div className='w-117.5  bg-[#eaedf8] place-content-center rounded-[20px]'>
                        <img src="src/assets/Figure → speaker-3.jpg.png" alt="" className='w-112.5 h-127 items-center left-2.5 pt-2.5 px-2.5' />
                        <div className='flex gap-39.75 items-center px-10 '>
                           <div className=''>
                             <h1 className='text-[20px] font-bold pt-7'>Arlene McCoy</h1>
                            <p className='pt-2.75 pb-8 '>Innovation Strategy Expert</p>
                           </div>
                            <img src="src/assets/Link (2).png" alt="" className='' />
                        </div>
                    </div>

                </div>

                <div className='flex gap-2.5  justify-center pb-25'>
                    <div className='flex items-center pt-15'>
                        <img src="src/assets/Figure → author-1.jpg.png" alt="" />
                        <img src="src/assets/Background+Border.png" alt="" />
                    </div>
                    <p className='items-center pt-16.25'>Join our speaker and help weave innovation, quality, and success together worldwide.</p>
                </div>


            </div>
        </div>
    )
}

export default Speakers
