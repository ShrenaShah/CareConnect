import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar(){
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const handleLogout = ()=>{
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">CareConnect</Link>
        <div className="space-x-3">
          <Link to="/posts" className="text-sm">All Posts</Link>
          {token ? (
            <>
              <Link to="/posts/create" className="text-sm">Create</Link>
              <Link to="/dashboard" className="text-sm">Dashboard</Link>
              <button onClick={handleLogout} className="text-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/signup" className="text-sm">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
