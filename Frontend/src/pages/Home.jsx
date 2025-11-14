import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold mb-4">Welcome to CareConnect</h1>
      <p className="mb-6">A community-driven platform to request and offer help.</p>
      <div className="space-x-3">
        <Link to="/posts" className="px-4 py-2 bg-blue-600 text-white rounded">View Posts</Link>
        <Link to="/signup" className="px-4 py-2 border rounded">Join</Link>
      </div>
    </div>
  )
}
