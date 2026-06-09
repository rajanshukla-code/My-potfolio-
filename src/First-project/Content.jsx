import React from 'react'

const Content = (props) => {
  return (
    <div className='w-44 h-[17em] sm:h-[22.5em] md:h-[23.9em] lg:h-[25.7em] sm:w-60 md:w-72 mr-5 md:mr-8'>
        <span className='text-sm sm:text-[1rem] px-3 py-1.5 text-black bg-[#cccccc] rounded-full relative top-10 left-2.5'>{props.num}</span>
      
      <img className='rounded-3xl sm:w-52 md:w-56 lg:w-[16rem]'
       src={props.img} alt="" />

       <div className='relative bottom-24 md:bottom-24 w-40 sm:w-52 md:w-56 lg:w-60 sm:px-2.5'>
     
 <p className="text-sm text-white hidden sm:inline mx-2 w-32 sm:w-44 md:w-52 [text-shadow:1px_1px_3px_rgba(0,0,0,0.9)]">
  {props.why}
</p>

 <p className="text-sm sm:hidden text-white mx-2 w-32 sm:w-44 md:w-52 [text-shadow:1px_1px_3px_rgba(0,0,0,0.9)]">
   {props.why.substring(0, 40)}...
</p>



         <div className='flex justify-between mt-1.5 sm:mt-2 md:mt-5 px-2 sm:px-2 '>
          <span className='text-white text-[11px] sm:text-sm bg-[#8b8b8b] font-semibold rounded-xl px-2'>{props.channel}</span>
          <button className='px-2 text-[11px] sm:text-sm bg-blue-600 font-semibold text-white rounded-xl'>Follow</button>
         </div>
        </div> 
   
    </div>
  )
}

export default Content
