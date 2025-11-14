import React, { useEffect, useState } from 'react'
import api from '../api/axios'

export default function Dashboard(){
  const [posts,setPosts] = useState([])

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

  return (
    <div>
      <h2 className="text-2xl mb-4">My Posts</h2>
      {posts.length===0 ? <p>No posts yet</p> : (
        <ul className="space-y-3">
          {posts.map(p=> (
            <li key={p._id} className="p-3 bg-white rounded shadow">
              <div className="flex justify-between">
                <div>
                  <div className="font-bold">{p.title}</div>
                  <div className="text-sm text-gray-600">{p.category}</div>
                </div>
                <div className="text-sm">{new Date(p.createdAt).toLocaleString()}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
