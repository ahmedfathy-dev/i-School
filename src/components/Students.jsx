
import React from "react";

function Students() {
  return (
    <div className="relative w-full h-screen overflow-hidde py-20">
      
      {/* Background Image */}
      <img
        src="rrrr.svg"
        alt="bg"
        className="absolute inset-0 w-full h-full object-cover"
      />


      {/* Certificate Image */}
      <div className="relative flex items-center justify-center h-full">
        <img
          src="ggggg.webp"
          alt="certificate"
          className="w-[85%] md:w-[65%] lg:w-[55%] rounded-2xl shadow-2xl"
        />
      </div>

    </div>
  );
}

export default  Students;