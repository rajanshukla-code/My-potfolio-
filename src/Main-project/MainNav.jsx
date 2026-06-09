import React from 'react'

const MainNav = () => {
  return (
    <div className='w-full h-14 px-5 bg-[#013339] flex justify-between text-white items-center'>
      <span>logo</span>
      <div className='hidden sm:flex gap-3 md:gap-5 border px-2 py-1.5'>
        <a href="/first" target='main'>page</a>
        
        <a href="/todo">Todo App</a>
        <span>about us</span>
      </div>
      <span>sign in</span>
    </div>
  )
}

export default MainNav
