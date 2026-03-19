import React, { useState } from 'react'
import Logo from '../../assets/website/coffee_logo.png';
import { FaCoffee } from 'react-icons/fa';

const Menus = [
  { id: 1, name: 'Home', link: '/#' },
  { id: 2, name: 'Services', link: '/#services' },
  { id: 3, name: 'About', link: '/#about' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="fixed top-0 w-full z-50 backdrop-blur-md bg-secondary/80 shadow-md">
        <div className="container py-2">
          <div className="flex justify-between items-center gap-4">

            {/* Logo */}
            <a href="#" className='font-bold text-2xl text-white sm:text-3xl flex items-center gap-2 font-cursive'>
              <img src={Logo} alt="Logo" className='w-12'/>
              Coffee Cafe
            </a>

            {/* Menu */}
            <ul className='hidden sm:flex items-center gap-6'>
              {Menus.map((data) => (
                <li key={data.id}>
                  <a 
                    href={data.link}
                    className='relative text-lg text-white/70 hover:text-white duration-300 group'
                  >
                    {data.name}
                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Button */}
            <button 
              onClick={() => setOpen(true)}
              className='bg-primary px-5 py-2 rounded-full hover:scale-110 duration-300 flex items-center gap-2 shadow-lg'
            >
              Order
              <FaCoffee />
            </button>

          </div>
        </div>
      </div>

      {/* Order Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl w-[300px]">
            <h2 className="text-xl font-bold mb-4">Order Coffee ☕</h2>

            <input placeholder="Your Name" className="border p-2 w-full mb-3"/>
            <input placeholder="Coffee Type" className="border p-2 w-full mb-3"/>

            <div className="flex justify-between">
              <button 
                onClick={() => setOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>

              <button className="px-4 py-2 bg-primary text-white rounded">
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;