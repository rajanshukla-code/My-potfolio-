import React from 'react'

const LeftText = ({ mode }) => {
  return (
    <div className='text-center sm:w-52 lg:w-64 mt-7 sm:mt-10 sm:mr-16'>
      <span
        className={`text-3xl sm:text-4xl font-bold leading-normal ${
          mode ? 'text-black' : 'text-white'
        }`}
      >
        Segmentation
        <br />
        Fevorite
        <br />
        Future Life
      </span>

      <p
        className={`mt-6 mb-4 sm:w-52 ${
          mode ? 'text-gray-700' : 'text-gray-300'
        }`}
      >
        This page gives Random <br />
        Career Segmentation.   <br />
        The 
        today gen'z Future   <br />
        choice is very deffrent.
      </p>
    </div>
  )
}

export default LeftText