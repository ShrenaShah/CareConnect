import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar(){
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  
  const handleLogout = ()=>{
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <span className="font-bold text-2xl tracking-tight text-gray-900">Care<span className="text-primary-600">Connect</span></span>
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/posts" className="text-gray-600 hover:text-primary-600 font-medium text-sm">Explore Issues</Link>
          {token ? (
            <div className="flex items-center gap-4">
              <Link to="/posts/create" className="btn-primary py-2 px-4 text-sm">Report Issue</Link>
              <div className="h-8 w-[1px] bg-gray-200"></div>
              <Link to="/profile" className="flex items-center gap-3 group">
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-semibold text-gray-900 group-hover:text-primary-600 truncate max-w-[100px]">{user.name}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">{user.role || 'Member'}</div>
                </div>
                {user.avatar ? (
                  <img src={user.avatar} className="h-10 w-10 rounded-full object-cover border-2 border-primary-100" />
                ) : (
                  <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold border-2 border-primary-50">
                    {user.name?.[0].toUpperCase()}
                  </div>
                )}
              </Link>
              <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50" title="Logout">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-gray-600 hover:text-primary-600 font-medium text-sm">Sign In</Link>
              <Link to="/signup" className="btn-primary py-2 px-4 text-sm">Join Community</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
