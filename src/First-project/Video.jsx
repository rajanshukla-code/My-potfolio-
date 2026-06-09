import React from 'react'
import Content from './Content'

const Video = ({mode}) => {
     const data = [
  {
    img: 'https://images.unsplash.com/photo-1687349149994-ce01bf8d128f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    channel: 'Army',
    why: 'Army is a disciplined and powerful organization.'

  },
  {
    img: 'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    channel: 'Coding',
     why: 'Coding builds logic and creates powerful digital solutions'
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1744395627197-dabba2218b6d?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    channel: 'Riding',
    why: 'Riding gives freedom, thrill, and adventurous experience'
  },
  {
    img: 'https://images.unsplash.com/photo-1647456763515-6a95d68c192f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    channel: 'Gym',
     why: 'Coding builds logic and creates powerful digital solutions'
  },
  {
    img: 'https://images.unsplash.com/photo-1624459294093-b7f9737abda8?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    channel: 'Nuture',
    why: 'Nurture focuses on care, growth, and emotional development'
  },
    {
    img: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    channel: 'Model',
    why: 'Modeling expresses, confidence and creative personality'
  },
    {
    img: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWVuJTIwbW9kZWx8ZW58MHx8MHx8fDA%3D',
    channel: 'Profession',
    why: 'Profession builds career, skills, and long term success'
  }

]
  return (
    <div className='overflow-x-auto scrolbar flex mx-6'>
      
      {
        data.map(function(elem, idx) {
            return <Content key={idx} img={elem.img} why={elem.why} num={idx+1} channel={elem.channel} />
        })
      }
    </div>
  )
}

export default Video
