function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full text-center transform transition-all duration-300 hover:scale-105">
        <div className="mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white text-2xl font-bold">!</span>
          </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Ciao <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">World!</span>
        </h1>
        
        <p className="text-gray-600 mb-6 text-lg">
          Benvenuto nella tua prima app React con Tailwind CSS!
        </p>
        
        <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-3 rounded-full font-semibold text-lg inline-block hover:shadow-lg transition-shadow duration-300">
          ✨ Iniziamo!
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            Creato con React 18 + Vite + Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  )
}

export default App