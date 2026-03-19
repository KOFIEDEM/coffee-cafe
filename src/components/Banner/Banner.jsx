import React from 'react'
import { GrSecure } from 'react-icons/gr';
import { IoFastFood } from 'react-icons/io5';
import { GiFoodTruck } from 'react-icons/gi';
import BannerImg from '../../assets/coffee_white.png';
import BgTexture from '../../assets/website/coffee_texture.png';

const bgImage = {
  backgroundImage: `url(${BgTexture})`,
  backgroundColor: '#f5f5f5',
  backgroundSize: 'cover',
};

const Banner = () => {
  return (
    <div style={bgImage}>
      <div className='container min-h-[550px] flex items-center py-12'>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>

          {/* Image */}
          <img src={BannerImg} alt="" className='max-w-[400px] mx-auto drop-shadow-xl'/>

          {/* Content */}
          <div className='flex flex-col gap-6'>
            <h1 className='text-3xl sm:text-4xl font-bold font-cursive'>
              Premium Blend Coffee
            </h1>

            <p className='text-gray-600 leading-7'>
              Experience the rich and bold flavors of our premium coffee, crafted from the finest beans worldwide.
            </p>

            <div className='grid grid-cols-2 gap-6'>
              <div className='space-y-4'>
                <div className='flex items-center gap-3'>
                  <GrSecure className='h-10 w-10 p-2 bg-red-100 rounded-full'/>
                  Premium Coffee
                </div>

                <div className='flex items-center gap-3'>
                  <IoFastFood className='h-10 w-10 p-2 bg-orange-100 rounded-full'/>
                  Hot Coffee
                </div>

                <div className='flex items-center gap-3'>
                  <GiFoodTruck className='h-10 w-10 p-2 bg-yellow-100 rounded-full'/>
                  Cold Coffee
                </div>
              </div>

              <div className='border-l-4 pl-4'>
                <h2 className='text-xl font-semibold'>Tea Lovers</h2>
                <p className='text-gray-500 text-sm'>
                  Enjoy our wide variety of teas with rich aroma and taste.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default Banner;