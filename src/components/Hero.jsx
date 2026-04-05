import React from 'react'

function Hero() {
  return (
<>
    <div className="flex items-center justify-between p-3">
    <div className="w-full min-h-screen flex items-center justify-center bg-white px-6">
      <div className="max-w-2xl">

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Today’s Generation <br />
          Tomorrow’s{" "}
          <span className="bg-blue-600 text-white px-4 text-2xl py-2 rounded-full inline-block mt-2">
            Tech Leaders
          </span>
        </h1>

        {/* List */}
        <div className="mt-8 space-y-4">

          <div className="flex items-start gap-3">
            <span className="text-blue-600 text-xl">✔</span>
            <p className="text-gray-700">
              <span className="font-semibold text-blue-600">
                Live 1:1 Online
              </span>{" "}
              coding classes for grades 1-12
            </p>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-blue-600 text-xl">✔</span>
            <p className="text-gray-700">
              <span className="font-semibold text-blue-600">
                Accredited
              </span>{" "}
              curriculum based on real-world projects
            </p>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-blue-600 text-xl">✔</span>
            <p className="text-gray-700">
              <span className="font-semibold  text-blue-600">
                World’s best
              </span>{" "}
              instructors, in the comfort of home
            </p>
          </div>
        </div>

        {/* Button */}
        <button className="mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full text-lg font-medium transition">
          Message Us on WhatsApp
        </button>


      </div>
    </div>
  

      <div className="flex p-9">
        <img
          className="w-250"
          src="one.webp"
          />
        
      </div>
 
    </div>
<div className='mx-auto w-190 p-10 text-2xl'>
    <p>+48 professional developers tech tools in one curriculum</p>
</div>

</>


  )
}

export default Hero