import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] opacity-10 pointer-events-none">
        <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-primary-400 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-[-100px] w-[400px] h-[400px] bg-primary-600 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-1.5 mb-6 bg-primary-50 text-primary-700 rounded-full text-sm font-semibold tracking-wide uppercase">
             Building Stronger Communities
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-8 leading-tight">
            Connecting Hearts, <br />
            <span className="text-primary-600 bg-clip-text">Solving Issues Together</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            CareConnect is a community-driven platform where neighborly help meets modern simplicity. Report local issues, request assistance, or offer a helping hand.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link to="/posts" className="btn-primary py-4 px-10 text-lg shadow-xl shadow-primary-200 w-full sm:w-auto">
              Explore Issues
            </Link>
            <Link to="/signup" className="px-10 py-4 bg-white text-gray-900 border border-gray-200 rounded-xl font-semibold hover:border-primary-300 hover:text-primary-600 transition-all w-full sm:w-auto">
              Join the Community
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mt-10">
            <div className="premium-card p-8">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor font-bold">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2">Report Problems</h3>
              <p className="text-gray-500 text-sm">Spotted a pothole or a broken light? Snap a photo and let the community know instantly.</p>
            </div>
            <div className="premium-card p-8">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor font-bold">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2">Collaborative Action</h3>
              <p className="text-gray-500 text-sm">Discuss solutions, upvote critical issues, and track progress until they're resolved.</p>
            </div>
             <div className="premium-card p-8">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor font-bold">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2">Real Resolution</h3>
              <p className="text-gray-500 text-sm">Transparency in community management. See issues move from 'Open' to 'Resolved'.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
