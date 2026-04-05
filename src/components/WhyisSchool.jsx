import React from 'react'

function Whyischool() {
  return (
    <div> 
      <div className='mx-auto w-fit pt-20 py-5 text-3xl font-bold'>
        <h2>Why is School? </h2>
      </div>

      {/* oo */}
      <div className='flex align-start py-20'>

        <div className='space-y-3 pl-9 '>

          <div className='pl-25  '> 
            <div className=" flex w-120 bg-blue-600 text-white pl-3 p-1 rounded-full text-lg font-medium transition">
              <div className="flex ">
                <img className="w-15 flex" src="icon1.svg"/>
              </div>    
              <div className='p-4' >
                <p className='text-1xl ' > Steam & Ai Accredited curriculum </p>
                <p className='text-xs text-gray-300 w-75'>
                  Students learn coding using the same plateforms as professionals
                </p>
              </div>
            </div>
          </div>
          <div className='pl-25  '> 
            <div className=" flex w-120  text-black border border-gray-300 pl-3 p-1 rounded-full text-lg font-medium transition">
              <div className="flex ">
                <img className="w-15 flex" src="camera.svg"/>
              </div>    
              <div className='p-4' >
                <p className='text-1xl ' > line online </p>
                <p className='text-xs text-gray-500 w-75'>
                  1:1 clasess weith personalized instructors
                </p>
              </div>
            </div>
          </div>
          <div className='pl-25 '> 
            <div className=" flex w-120  text-black border border-gray-300 pl-3 p-1 rounded-full text-lg font-medium transition">
              <div className="flex ">
                <img className="w-15 flex" src="shh.svg"/>
              </div>    
              <div className='p-4' >
                <p className='text-1xl ' > Top CS teashers  </p>
                <p className='text-xs text-gray-500 w-75'>
                  From across the trined by our exeprt team to teach coding in English & Arapik
                </p>
              </div>
            </div>
          </div>

          <div className='pl-25 '> 
            <div className=" flex w-120  text-black border border-gray-300 pl-3 p-1 rounded-full text-lg font-medium transition">
              <div className="flex ">
                <img className="w-15 flex" src="bagg.svg"/>
              </div>    
              <div className='p-4' >
                <p className='text-1xl ' > Long-term tech career plan </p>
                <p className='text-xs text-gray-500 w-75'>
                  With visibility into your chelds gtowth 
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* الصوره */}
        <div className=' px-20 w-150'  >

          <img
            className=""
            src="fffff.png"
          />
          <div className="text-center  w-135 pt-10 ">
            <p className="text-gray-600">
              Track your child’s progress and what’s coming up ahead,
              get feedback, and review on every class
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Whyischool