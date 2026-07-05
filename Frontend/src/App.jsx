import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Posts from './pages/Posts'
import PostDetail from './pages/PostDetail'
import CreatePost from './pages/CreatePost'
import Profile from './pages/Profile'
import Navbar from './components/Navbar'
import RequireAuth from './components/RequireAuth'

export default function App(){
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto p-4 px-0 pb-20">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/dashboard" element={<RequireAuth><Dashboard/></RequireAuth>} />
          <Route path="/profile" element={<RequireAuth><Profile/></RequireAuth>} />
          <Route path="/posts" element={<Posts/>} />
          <Route path="/posts/create" element={<RequireAuth><CreatePost/></RequireAuth>} />
          <Route path="/posts/edit/:id" element={<RequireAuth><CreatePost/></RequireAuth>} />
          <Route path="/posts/:id" element={<PostDetail/>} />
        </Routes>
      </main>
    </div>
  )
}
