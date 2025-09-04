import React from "react";

// Service Card Component
const ServiceCard = ({ title, icon, subtitle, gradient }) => (
  <div className="yellow-glassmorphism p-6 m-4 cursor-pointer hover:scale-105 transition-all duration-300 max-w-sm">
    <div className="flex flex-col items-center text-center">
      <div className={`w-16 h-16 rounded-full flex justify-center items-center mb-4 ${gradient} shadow-lg`}>
        <div className="text-3xl">{icon}</div>
      </div>
      <h3 className="text-yellow-100 text-xl font-black mb-3">{title}</h3>
      <p className="text-yellow-200 text-sm font-semibold leading-relaxed">
        {subtitle}
      </p>
    </div>
  </div>
);

const Services = () => (
  <div className="flex w-full justify-center items-center gradient-bg-services py-20">
    <div className="flex flex-col items-center justify-center max-w-7xl w-full px-6">
      
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-gradient text-4xl sm:text-6xl font-black mb-6">
          Epic Services <br />
          <span className="bounce-animation inline-block">💪</span> For Crypto Bros! <span className="bounce-animation inline-block">🔥</span>
        </h1>
        <p className="text-yellow-100 font-semibold text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
          We're building the most legendary crypto platform in the multiverse! 🌌 <br />
          These are the services that make us absolutely unstoppable! 🚀
        </p>
      </div>

      {/* Service Cards Grid */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 w-full">
        <ServiceCard
          gradient="bg-gradient-to-r from-yellow-400 to-orange-500"
          title="🛡️ Fort Knox Security"
          icon="🔐"
          subtitle="Your crypto is safer than a dragon's treasure! We use military-grade encryption that even hackers fear! 💎"
        />
        <ServiceCard
          gradient="bg-gradient-to-r from-green-400 to-blue-500"
          title="⚡ Lightning Speed"
          icon="🚀"
          subtitle="Transactions faster than your ex leaving you! We're talking nanosecond speeds that defy physics! ⚡"
        />
        <ServiceCard
          gradient="bg-gradient-to-r from-purple-400 to-pink-500"
          title="💰 Zero Fees (Almost)"
          icon="🎯"
          subtitle="Fees so low, you'll think we made a mistake! More money in your pocket means more lambos! 🏎️"
        />
        <ServiceCard
          gradient="bg-gradient-to-r from-red-400 to-yellow-500"
          title="🌍 Global Domination"
          icon="🌐"
          subtitle="Send crypto to Mars, Venus, or your neighbor! Our network spans the entire known universe! 🛸"
        />
        <ServiceCard
          gradient="bg-gradient-to-r from-indigo-400 to-purple-500"
          title="🤖 AI-Powered"
          icon="🧠"
          subtitle="Our AI is so smart, it predicts the future! It probably knows what you're thinking right now! 🔮"
        />
        <ServiceCard
          gradient="bg-gradient-to-r from-pink-400 to-red-500"
          title="📈 Moon Guaranteed"
          icon="🌙"
          subtitle="We don't just go to the moon - we buy the moon! Every transaction is a step closer to Valhalla! 🏰"
        />
      </div>

      {/* Call to Action */}
      <div className="mt-16 text-center">
        <button className="crypto-button text-xl px-12 py-6 pulse-animation">
          🚀 Join The Revolution Now! 
        </button>
      </div>
    </div>
  </div>
);

export default Services;