import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
     
     <div className='p-5 bg-blue-700  flex justify-between'>
                <h2 className='font-medium text-2xl '>Media Search</h2>
                <div className='flex gap-5 text-xl items-center'>
                    <Link className='text-lg rounded bg-white text-black py-2 px-4' to='/' > Search </Link>
                    <Link className='text-lg rounded bg-white text-black px-4 py-2' to='collection'>Collection </Link>
                </div>
        </div>
  )
}

export default Navbar