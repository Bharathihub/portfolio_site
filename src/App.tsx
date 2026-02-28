import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Page1 from './pages/Page1'
import Page2 from './pages/Page2'
import Page3 from './pages/Page3'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState(1)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px'}}></div>
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Page Content */}
        <div className="flex-1 flex items-center justify-center p-4 md:p-8">
          {currentPage === 1 && <Page1 />}
          {currentPage === 2 && <Page2 />}
          {currentPage === 3 && <Page3 />}
        </div>

        {/* Navigation Arrows */}
        <div className="fixed bottom-8 right-8 flex gap-4">
          {currentPage > 1 && (
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              className="w-12 h-12 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full flex items-center justify-center transition border border-white/20"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          {currentPage < 3 && (
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              className="w-12 h-12 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full flex items-center justify-center transition border border-white/20"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>

        {/* Page Indicator */}
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
          <div className={`w-2 h-2 rounded-full transition ${currentPage === 1 ? 'bg-white' : 'bg-white/30'}`}></div>
          <div className={`w-2 h-2 rounded-full transition ${currentPage === 2 ? 'bg-white' : 'bg-white/30'}`}></div>
          <div className={`w-2 h-2 rounded-full transition ${currentPage === 3 ? 'bg-white' : 'bg-white/30'}`}></div>
        </div>
      </div>
    </div>
  )
}

export default App
