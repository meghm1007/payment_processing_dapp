import React from "react";

// Dummy transaction data - you'll replace this with real data from your blockchain
const dummyData = [
  {
    id: 1,
    url: "https://media.giphy.com/media/TAmj8nLSdBqCc/giphy.gif",
    message: "TO THE MOON BRO! 🚀",
    timestamp: "12/21/2021, 4:33:21 PM",
    addressFrom: "0xCryptoBro1337",
    amount: "69.420",
    addressTo: "0xMoonLambo2024",
  },
  {
    id: 2,
    url: "https://media.giphy.com/media/5VKbvrjxpVJCM/giphy.gif",
    message: "HODL STRONG DIAMOND HANDS! 💎🙌",
    timestamp: "12/21/2021, 4:33:21 PM",
    addressFrom: "0xDiamondHands",
    amount: "42.0",
    addressTo: "0xChadWallet",
  },
  {
    id: 3,
    url: "https://media.giphy.com/media/jpVnC65DmYeyRL4LHS/giphy.gif",
    message: "This is the way! 💪",
    timestamp: "12/21/2021, 4:33:21 PM",
    addressFrom: "0xCryptoChad",
    amount: "100.0",
    addressTo: "0xMoonBound",
  },
];

// Transaction Card Component
const TransactionCard = ({ addressTo, addressFrom, timestamp, message, amount, url }) => {
  
  // Function to shorten wallet addresses for display
  const shortenAddress = (address) => `${address.slice(0, 8)}...${address.slice(address.length - 6)}`;

  return (
    <div className="dark-glassmorphism m-4 flex flex-1 min-w-[300px] max-w-[400px] flex-col p-6 hover:scale-105 transition-all duration-300">
      <div className="flex flex-col items-center w-full">
        
        {/* Transaction Info */}
        <div className="w-full mb-6 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-yellow-400 font-bold text-sm">FROM:</span>
            <a href={`https://sepolia.etherscan.io/address/${addressFrom}`} target="_blank" rel="noreferrer" 
               className="text-yellow-100 hover:text-yellow-300 transition-colors font-mono text-sm">
              {shortenAddress(addressFrom)}
            </a>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-yellow-400 font-bold text-sm">TO:</span>
            <a href={`https://sepolia.etherscan.io/address/${addressTo}`} target="_blank" rel="noreferrer"
               className="text-yellow-100 hover:text-yellow-300 transition-colors font-mono text-sm">
              {shortenAddress(addressTo)}
            </a>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-yellow-400 font-bold text-sm">AMOUNT:</span>
            <span className="text-gradient font-black text-lg">{amount} ETH</span>
          </div>
          
          {message && (
            <div className="mt-4 p-3 bg-yellow-400/10 rounded-lg border border-yellow-400/20">
              <p className="text-yellow-100 text-sm font-semibold text-center">
                💬 "{message}"
              </p>
            </div>
          )}
        </div>
        
        {/* GIF Display */}
        <div className="relative w-full mb-4">
          <img
            src={url || "https://media.giphy.com/media/TAmj8nLSdBqCc/giphy.gif"}
            alt="transaction gif"
            className="w-full h-48 rounded-xl shadow-lg object-cover border-2 border-yellow-400/20"
          />
          <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded-full text-xs font-black">
            GIF 🎭
          </div>
        </div>
        
        {/* Timestamp */}
        <div className="crypto-card px-6 py-3 rounded-full shadow-xl">
          <p className="text-white font-black text-sm">⏰ {timestamp}</p>
        </div>
      </div>
    </div>
  );
};

const Transactions = () => {
  return (
    <div className="flex w-full justify-center items-center gradient-bg-transactions py-20">
      <div className="flex flex-col items-center max-w-7xl w-full px-6">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          {dummyData.length > 0 ? (
            <>
              <h1 className="text-gradient text-4xl sm:text-6xl font-black mb-6">
                🔥 Epic Transactions 
                <br />
                <span className="bounce-animation inline-block">💎</span> From The Bros! <span className="bounce-animation inline-block">🚀</span>
              </h1>
              <p className="text-yellow-100 font-semibold text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
                Check out these legendary transactions from our crypto community! 🌟 <br />
                Every transaction is a step closer to financial freedom! 💪
              </p>
            </>
          ) : (
            <>
              <h1 className="text-gradient text-4xl sm:text-6xl font-black mb-6">
                🚀 Ready For Takeoff!
              </h1>
              <p className="text-yellow-100 font-semibold text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
                No transactions yet, but the moon is waiting! 🌙 <br />
                Be the first brave soul to send crypto like a true legend! 💎
              </p>
            </>
          )}
        </div>

        {/* Transactions Grid */}
        {dummyData.length > 0 && (
          <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 w-full">
            {dummyData.reverse().map((transaction, i) => (
              <TransactionCard key={i} {...transaction} />
            ))}
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <button className="crypto-button text-xl px-12 py-6 pulse-animation">
            💎 Start Your Journey! 
          </button>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
