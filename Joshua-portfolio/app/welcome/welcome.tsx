export function Welcome() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-3xl"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          {/* Name */}
          <div className="text-center mb-12">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="block text-white">Timmy</span>
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Tuffknuckles
              </span>
            </h1>
            <p className="text-xl text-gray-300 font-medium">Professional ragebaiiter</p>
          </div>

          {/* About Section */}
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl p-8 sm:p-10 mb-12 shadow-2xl hover:shadow-blue-500/10 transition-shadow">
            <h2 className="text-3xl font-bold text-white mb-4">About Me</h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              I am employed 2 year old
            </p>
            
            {/* Skills/Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 border border-slate-600/50 rounded-xl p-4 hover:border-blue-500/50 transition-colors">
                <p className="text-gray-200 font-semibold">i like valorant</p>
              </div>
              <div className="bg-slate-700/50 border border-slate-600/50 rounded-xl p-4 hover:border-purple-500/50 transition-colors">
                <p className="text-gray-200 font-semibold">i can bench 200 pounds</p>
              </div>
              <div className="bg-slate-700/50 border border-slate-600/50 rounded-xl p-4 hover:border-pink-500/50 transition-colors">
                <p className="text-gray-200 font-semibold">I make 7 figures</p>
              </div>
              <div className="bg-slate-700/50 border border-slate-600/50 rounded-xl p-4 hover:border-green-500/50 transition-colors">
                <p className="text-gray-200 font-semibold">I pro</p>
              </div>
              <div className="bg-slate-700/50 border border-slate-600/50 rounded-xl p-4 hover:border-amber-500/50 transition-colors">
                <p className="text-gray-200 font-semibold">Can afford ram</p>
              </div>
              <div className="bg-slate-700/50 border border-slate-600/50 rounded-xl p-4 hover:border-cyan-500/50 transition-colors">
                <p className="text-gray-200 font-semibold">Has 5090</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}