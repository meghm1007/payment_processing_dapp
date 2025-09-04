import React, { useState } from "react";
import Loader from "./Loader";

// Input component for form fields
const Input = ({ placeholder, name, type, value, handleChange, icon }) => (
  <div className="relative my-3 w-full">
    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-yellow-400 text-xl">
      {icon}
    </div>
    <input
      placeholder={placeholder}
      type={type}
      step="0.0001"
      value={value}
      onChange={(e) => handleChange(e, name)}
      className="crypto-input w-full pl-14"
    />
  </div>
);

const Welcome = () => {
  // State for form data
  const [formData, setFormData] = useState({
    addressTo: "",
    amount: "",
    keyword: "",
    message: "",
  });
  
  // State for loading when sending transaction
  const [isLoading, setIsLoading] = useState(false);

  // Handle input changes
  const handleChange = (e, name) => {
    setFormData((prevState) => ({ ...prevState, [name]: e.target.value }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const { addressTo, amount, keyword, message } = formData;

    // Basic validation
    if (!addressTo || !amount || !keyword || !message) {
      alert("🚨 Yo bro! Fill all the fields to send crypto! 💰");
      return;
    }

    // Set loading state
    setIsLoading(true);
    
    // Simulate transaction (you'll replace this with actual blockchain logic)
    setTimeout(() => {
      setIsLoading(false);
      alert("🚀 Transaction sent successfully! To the moon! 🌙");
      // Reset form
      setFormData({ addressTo: "", amount: "", keyword: "", message: "" });
    }, 3000);
  };

  return (
    <div className="flex w-full justify-center items-center min-h-screen">
      <div className="flex lg:flex-row flex-col items-center justify-between max-w-7xl w-full px-6 py-12 gap-12">
        
        {/* Left Section - Welcome Text */}
        <div className="flex flex-1 justify-center items-center flex-col lg:items-start lg:pr-12">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl text-gradient text-center lg:text-left font-black leading-tight mb-6">
            Send Crypto <br /> 
            <span className="bounce-animation inline-block">💎</span> Like a Boss! <span className="bounce-animation inline-block">🚀</span>
          </h1>
          <p className="text-center lg:text-left mt-6 text-yellow-100 font-semibold text-lg lg:text-xl max-w-lg leading-relaxed">
            Welcome to COINBRO! 💪 The most epic crypto platform where legends send digital money across the galaxy! 🌌
          </p>
          
          {/* Connect Wallet Button */}
          <button
            type="button"
            className="crypto-button mt-8 text-xl px-8 py-4 pulse-animation"
          >
            🔗 Connect Wallet Like a Chad
          </button>

          {/* Features Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-2xl mt-12">
            <div className="feature-card text-center">
              <div className="text-2xl mb-2">🛡️</div>
              <div className="text-yellow-100 font-bold text-sm">Ultra Secure</div>
            </div>
            <div className="feature-card text-center">
              <div className="text-2xl mb-2">⚡</div>
              <div className="text-yellow-100 font-bold text-sm">Lightning Fast</div>
            </div>
            <div className="feature-card text-center">
              <div className="text-2xl mb-2">💰</div>
              <div className="text-yellow-100 font-bold text-sm">Low Fees</div>
            </div>
            <div className="feature-card text-center">
              <div className="text-2xl mb-2">🌐</div>
              <div className="text-yellow-100 font-bold text-sm">Web 3.0</div>
            </div>
            <div className="feature-card text-center">
              <div className="text-2xl mb-2">🔗</div>
              <div className="text-yellow-100 font-bold text-sm">Blockchain</div>
            </div>
            <div className="feature-card text-center">
              <div className="text-2xl mb-2">🚀</div>
              <div className="text-yellow-100 font-bold text-sm">To The Moon</div>
            </div>
          </div>
        </div>

        {/* Right Section - Transaction Form */}
        <div className="flex flex-col flex-1 items-center justify-center w-full max-w-md">
          
          {/* Crypto Card */}
          <div className="crypto-card w-full max-w-sm mb-8 text-center">
            <div className="flex justify-between items-start mb-4">
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex justify-center items-center">
                <div className="text-white text-2xl">💎</div>
              </div>
              <div className="text-right">
                <div className="text-white/80 text-sm font-bold">COINBRO CARD</div>
                <div className="text-white text-xs">•••• •••• •••• 1337</div>
              </div>
            </div>
            <div className="text-left">
              <p className="text-white/80 font-bold text-sm">BALANCE</p>
              <p className="text-white font-black text-2xl">∞ ETH</p>
              <p className="text-white/80 text-xs mt-2">HODL STRONG 💪</p>
            </div>
          </div>

          {/* Transaction Form */}
          <div className="yellow-glassmorphism p-8 w-full max-w-sm">
            <h3 className="text-yellow-100 font-black text-xl text-center mb-6">
              🚀 Send Crypto Bro! 
            </h3>
            
            <Input 
              placeholder="Recipient Address" 
              name="addressTo" 
              type="text" 
              value={formData.addressTo} 
              handleChange={handleChange}
              icon="👤"
            />
            <Input 
              placeholder="Amount (ETH)" 
              name="amount" 
              type="number" 
              value={formData.amount} 
              handleChange={handleChange}
              icon="💰"
            />
            <Input 
              placeholder="GIF Keyword" 
              name="keyword" 
              type="text" 
              value={formData.keyword} 
              handleChange={handleChange}
              icon="🎭"
            />
            <Input 
              placeholder="Message to Bro" 
              name="message" 
              type="text" 
              value={formData.message} 
              handleChange={handleChange}
              icon="💬"
            />

            <div className="h-[2px] w-full bg-gradient-to-r from-yellow-400 to-orange-500 my-6 rounded-full" />

            {isLoading ? (
              <Loader />
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="crypto-button w-full text-lg py-4 mt-4"
              >
                💎 SEND TO THE MOON! 🚀
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;