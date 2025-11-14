import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'

export default function Dashboard(){
  const [posts,setPosts] = useState([])
  const navigate = useNavigate()

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await api.get('/issues/user/my-posts')
        setPosts(res.data)
      }catch(err){
        console.error(err)
      }
    }
    fetch()
  },[])

  const handleDelete = async (postId) => {
    if(!confirm('Delete this post?')) return
    try{
      await api.delete(`/issues/${postId}`)
      setPosts(prev => prev.filter(p => p._id !== postId))
    }catch(err){
      console.error(err)
    }
  }

  const handleEdit = (postId) => {
    navigate(`/posts/edit/${postId}`)
  }

  return (
    <div>
      <h2 className="text-2xl mb-4">My Posts</h2>
      {posts.length===0 ? <p>No posts yet</p> : (
        <ul className="space-y-3">
          {posts.map(p=> (
            <li key={p._id} className="p-3 bg-white rounded shadow">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-bold">{p.title}</div>
                  <div className="text-sm text-gray-600">{p.category}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-sm">{new Date(p.createdAt).toLocaleString()}</div>
                  <button onClick={()=>handleEdit(p._id)} className="px-2 py-1 bg-yellow-400 text-white rounded text-sm">Edit</button>
                  <button onClick={()=>handleDelete(p._id)} className="px-2 py-1 bg-red-600 text-white rounded text-sm">Delete</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
