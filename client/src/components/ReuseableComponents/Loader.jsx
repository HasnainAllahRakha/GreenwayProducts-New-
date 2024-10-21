import React from 'react'
import loaderGif from "../../assets/Loader.gif";

const Loader = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-white">
      <img src={loaderGif} alt="Loading..." className="w-96" />
      <p className="text-lg font-semibold text-black italic">Loading...</p>
    </div>
  )
}

export default Loader