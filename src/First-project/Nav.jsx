import React from 'react'
import { MdLightMode, MdDarkMode } from "react-icons/md";

const Nav = ({ mode, setMode }) => {
  return (
    <div className='pr-3 sm:pr-10 flex justify-between items-center pt-10'>
          <h5
        className={`px-4 py-2 hidden sm:inline rounded-full ${
          mode
            ? 'bg-gray-200 text-black'
            : 'bg-gray-700 text-white'
        }`}
      >
        TARGET AUDIENCE
      </h5>

        <h5
        className={`px-4 py-2 sm:hidden rounded-full ${
          mode
            ? 'bg-gray-200 text-black'
            : 'bg-gray-700 text-white'
        }`}
      >
        AUDIENCE
      </h5>

     
<div className='flex gap-5 items-center'>
   <h5
        className={`px-4 py-2 rounded-full hidden sm:inline ${
          mode
            ? 'bg-gray-200 text-black'
            : 'bg-gray-700 text-white'
        }`}
      >
        MORDERN PROFESSIONS
      </h5>
   <h5
        className={`px-4 py-2 rounded-full sm:hidden ${
          mode
            ? 'bg-gray-200 text-black'
            : 'bg-gray-700 text-white'
        }`}
      >
        PROFESSIONS
      </h5>
      <div
        onClick={() => setMode(!mode)}
        className='text-3xl cursor-pointer'
      >
        {mode ? <MdDarkMode /> : <MdLightMode />}
      </div>
    </div>
    </div>
  )
}

export default Nav