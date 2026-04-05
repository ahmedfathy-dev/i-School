import React from 'react'
import { FaStar } from "react-icons/fa";
function Blog() {
  return (
    <div className='flex items-center gap-8 border-b py-0.5 border-gray-100'>
      <img className='w-40 p-5'  src='badg.webp'/>
      <ul className='flex gap-10'>
         <li>Students</li>
      <li className='flex items-center'>Projects <FaStar className='text-yellow-400'/></li>
      <li>Why I School</li>
       <li>Blog</li>
      <li>Pricing</li>
      <li>Competitions</li>

      </ul>
      <button className='rounded-full border p-3 text-blue-600 hover:text-blue-300 transition'>login to Dashpoard</button>
      <button className='rounded-full border p-3 bg-green-400 text-white'>Conect Us</button>
    </div>
  )
}

export default Blog
