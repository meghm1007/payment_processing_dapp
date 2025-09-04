import React, { useState } from "react";

// Navigation items array for easy maintenance
const navItems = ["Market", "Exchange", "Tutorials", "Wallets"];

const NavBarItem = ({ title, classProps }) => (
  <li className={`mx-4 cursor-pointer ${classProps}`}>{title}</li>
);

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <nav className="w-full flex md:justify-center justify-between items-center p-4">
      {/* Logo Section */}
      <div className="md:flex-[0.5] flex-initial justify-center items-center">
        <div className="flex items-center cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-white mr-2 flex items-center justify-center">
            <div className="text-black font-bold text-lg">K</div>
          </div>
          <h1 className="text-white text-2xl font-bold">KRYPT</h1>
        </div>
      </div>

      {/* Desktop Navigation */}
      <ul className="text-white md:flex hidden list-none flex-row justify-between items-center flex-initial">
        {navItems.map((item, index) => (
          <NavBarItem key={item + index} title={item} />
        ))}
        <li className="bg-[#2952e3] py-2 px-7 mx-4 rounded-full cursor-pointer hover:bg-[#2546bd]">
          Login
        </li>
      </ul>

      {/* Mobile Navigation */}
      <div className="flex relative">
        {!toggleMenu && (
          <button
            className="text-white md:hidden cursor-pointer"
            onClick={() => setToggleMenu(true)}
          >
            {/* Hamburger Icon */}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}
        {toggleMenu && (
          <ul
            className="z-10 fixed -top-0 -right-2 p-3 w-[70vw] h-screen shadow-2xl md:hidden list-none
            flex flex-col justify-start items-end rounded-md blue-glassmorphism text-white animate-slide-in"
          >
            {/* Close Icon */}
            <li className="text-xl w-full my-2">
              <button
                className="text-white cursor-pointer"
                onClick={() => setToggleMenu(false)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </li>
            {navItems.map(
              (item, index) => <NavBarItem key={item + index} title={item} classProps="my-2 text-lg" />,
            )}
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
