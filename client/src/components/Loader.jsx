const Loader = () => (
  <div className="flex flex-col justify-center items-center py-6">
    <div className="relative">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-yellow-400 border-t-transparent"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-2xl animate-pulse">💎</div>
      </div>
    </div>
    <div className="mt-4 text-yellow-100 font-bold text-lg animate-pulse">
      🚀 Sending to the Moon...
    </div>
    <div className="mt-2 text-yellow-400 text-sm font-semibold">
      HODL tight bro! 💪
    </div>
  </div>
);

export default Loader;