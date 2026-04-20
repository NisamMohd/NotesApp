import React from 'react'

function Navbar() {
  return (
    <div className="h-[70px] bg-gray-800 rounded-3xl flex items-center px-4" >
        <nav>
            <h1 className="text-2xl font-medium bg-gradient-to-r from-blue-500 to-red-500 bg-clip-text text-transparent">React Notes App</h1>
        </nav>
    </div>
  )
}

export default Navbar