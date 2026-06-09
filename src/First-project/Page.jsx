import React from 'react'
import LeftText from './LeftText'
import Video from './Video'

const Page = ({ mode }) => {
  return (
    <div className='sm:mt-14 sm:flex pl-2 mt-2'>
      <LeftText mode={mode} />
      <Video mode={mode} />
    </div>
  )
}


export default Page