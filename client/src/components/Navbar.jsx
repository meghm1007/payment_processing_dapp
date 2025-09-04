import React, { useState } from "react";

// Navigation items array for easy maintenance
const navItems = ["💹 Markets", "🔄 Trade", "📚 Learn", "👛 Wallets"];

const NavBarItem = ({ title, classProps }) => (
  <li className={`mx-4 cursor-pointer hover:text-yellow-400 transition-all duration-300 font-bold ${classProps}`}>
    {title}
  </li>
);

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <nav className="w-full flex md:justify-center justify-between items-center p-6">
      {/* Logo Section */}
      <div className="md:flex-[0.5] flex-initial justify-center items-center">
        <div className="flex items-center cursor-pointer bounce-animation">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 mr-3 flex items-center justify-center shadow-lg">
            <div className="text-white font-black text-xl">💎</div>
          </div>
          <h1 className="text-gradient text-3xl font-black tracking-wider">COINBRO</h1>
        </div>
      </div>

      {/* Desktop Navigation */}
      <ul className="text-yellow-100 md:flex hidden list-none flex-row justify-between items-center flex-initial">
        {navItems.map((item, index) => (
          <NavBarItem key={item + index} title={item} />
        ))}
        <li className="crypto-button mx-4 pulse-animation">
          🚀 Connect Wallet
        </li>
      </ul>

      {/* Mobile Navigation */}
      <div className="flex relative">
        {!toggleMenu && (
          <button
            className="text-yellow-400 md:hidden cursor-pointer hover:text-yellow-300 transition-colors"
            onClick={() => setToggleMenu(true)}
          >
            {/* Hamburger Icon */}
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}
        {toggleMenu && (
          <ul
            className="z-50 fixed top-0 right-0 p-6 w-[80vw] h-screen shadow-2xl md:hidden list-none
            flex flex-col justify-start items-end rounded-l-3xl dark-glassmorphism text-yellow-100"
          >
            {/* Close Icon */}
            <li className="text-xl w-full my-4">
              <button
                className="text-yellow-400 cursor-pointer hover:text-yellow-300 transition-colors"
                onClick={() => setToggleMenu(false)}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </li>
            {navItems.map(
              (item, index) => <NavBarItem key={item + index} title={item} classProps="my-4 text-xl" />,
            )}
            <li className="crypto-button my-4 text-lg">
              🚀 Connect Wallet
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
