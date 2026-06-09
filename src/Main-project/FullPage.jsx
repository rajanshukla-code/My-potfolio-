import React from 'react'


const FullPage = () => {
  return (
    <div className='h-screen bg-[#0a2a68] text-white p-20'>
    <b className='text-4xl'>LET YOUR <br /> MIND <b className='text-pink-700'>EXPLORE</b> <br /> NEW WORLD</b>
    <p className='w-[40vw] py-5'>Lorem ipsum dolor sit elit. Magnam eaque saepe iure repud Lorem ipsum dolor sit amet. ntium ipsa obcaecati! Pariatur, maiores.</p>
    <div>
        <button className='border px-2 py-1 m-2'>BUY NOW</button>
        <button className='border px-2 py-1 m-2'>PLAY NOW</button>
    </div>
    <div className='w-80 flex justify-between mt-3'>
        <b>300+<br /><small>Unique Style</small></b>
        <b className='text-pink-700'>200+ <br /><small className=' text-white'> project finished</small> </b>
        <b>500+ <br /> <small>Happy customer</small></b>
    </div>
    </div>
  )
}

export default FullPage
