import React from "react";

const Footer = () => (
  <div className="w-full flex justify-center items-center flex-col gradient-bg-footer py-12">
    <div className="max-w-7xl w-full px-6">
      
      {/* Main Footer Content */}
      <div className="flex lg:flex-row flex-col justify-between items-center mb-12 gap-8">
        
        {/* Logo Section */}
        <div className="flex flex-col items-center lg:items-start">
          <div className="flex items-center cursor-pointer bounce-animation mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 mr-4 flex items-center justify-center shadow-lg">
              <div className="text-white font-black text-2xl">💎</div>
            </div>
            <h1 className="text-gradient text-4xl font-black tracking-wider">COINBRO</h1>
          </div>
          <p className="text-yellow-100 font-semibold text-lg text-center lg:text-left max-w-md">
            The most epic crypto platform in the multiverse! 🚀
          </p>
        </div>

        {/* Links Section */}
        <div className="flex flex-wrap justify-center lg:justify-end items-center gap-8">
          <div className="text-yellow-100 hover:text-yellow-400 transition-colors cursor-pointer font-bold text-lg">
            💹 Markets
          </div>
          <div className="text-yellow-100 hover:text-yellow-400 transition-colors cursor-pointer font-bold text-lg">
            🔄 Trade
          </div>
          <div className="text-yellow-100 hover:text-yellow-400 transition-colors cursor-pointer font-bold text-lg">
            📚 Learn
          </div>
          <div className="text-yellow-100 hover:text-yellow-400 transition-colors cursor-pointer font-bold text-lg">
            👛 Wallets
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mb-12">
        <h3 className="text-gradient text-2xl font-black mb-4">
          🌟 Join The Crypto Revolution! 
        </h3>
        <p className="text-yellow-100 font-semibold text-lg mb-6">
          Ready to become a crypto legend? The moon is just the beginning! 🌙✨
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="crypto-button text-lg px-8 py-3">
            🚀 Get Started
          </button>
          <button className="crypto-button text-lg px-8 py-3">
            💬 Join Community
          </button>
        </div>
      </div>

      {/* Contact Info */}
      <div className="text-center mb-8">
        <p className="text-yellow-200 font-semibold text-lg mb-2">
          📧 Contact the legends: <span className="text-yellow-400">bros@coinbro.com</span>
        </p>
        <p className="text-yellow-200 font-semibold">
          💬 Telegram: <span className="text-yellow-400">@CoinBroOfficial</span>
        </p>
      </div>

      {/* Divider */}
      <div className="h-[3px] w-full bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 rounded-full mb-8" />
      
      {/* Copyright */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-yellow-200 text-sm font-semibold">
          © 2024 COINBRO - Built by crypto bros, for crypto bros 💎🙌
        </p>
        <div className="flex gap-6">
          <span className="text-yellow-200 text-sm font-semibold cursor-pointer hover:text-yellow-400 transition-colors">
            Privacy Policy
          </span>
          <span className="text-yellow-200 text-sm font-semibold cursor-pointer hover:text-yellow-400 transition-colors">
            Terms of Service
          </span>
        </div>
      </div>

      {/* Fun Footer Message */}
      <div className="text-center mt-8">
        <p className="text-yellow-300 text-sm font-bold animate-pulse">
          🚀 This is not financial advice, but we're definitely going to the moon! 🌙
        </p>
      </div>
    </div>
  </div>
);

export default Footer;