import React from 'react'
import HeroImg from '../../assets/coffee2.png';

const Home = () => {
  return (
    <div className='min-h-[650px] bg-brandDark flex justify-center items-center text-white pt-20'>
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2">

          {/* Text */}
          <div className='flex flex-col justify-center gap-6'>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight">
              We serve the richest{" "}
              <span className='text-primary font-cursive drop-shadow-lg'>
                Coffee
              </span> in the city
            </h1>

            <button className='bg-gradient-to-r from-primary to-secondary px-6 py-3 rounded-full text-lg shadow-lg hover:scale-110 duration-300 w-fit'>
              Order Now ☕
            </button>
          </div>

          {/* Image */}
          <div className='flex justify-center items-center relative'>
            <img 
              src={HeroImg} 
              alt="" 
              className='w-[350px] sm:w-[450px] mx-auto animate-spin-slow'
            />

            <div className='absolute top-10 left-10 bg-primary px-4 py-2 rounded-lg shadow-lg'>
              Best Coffee
            </div>

            <div className='absolute bottom-10 right-10 bg-secondary px-4 py-2 rounded-lg shadow-lg'>
              Fresh Beans
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Home;