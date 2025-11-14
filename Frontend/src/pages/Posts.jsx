import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { Link } from 'react-router-dom'

export default function Posts(){
  const [posts,setPosts] = useState([])
  const [category,setCategory] = useState('')
  const [search,setSearch] = useState('')

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await api.get('/issues', { params: { category: category || undefined, search: search || undefined } })
        setPosts(res.data)
      }catch(err){
        console.error(err)
      }
    }
    fetch()
  },[category, search])

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <select value={category} onChange={e=>setCategory(e.target.value)} className="p-2 border rounded">
          <option value="">All Categories</option>
          <option>Blood</option>
          <option>Food</option>
          <option>Education</option>
          <option>Medical</option>
          <option>Lost & Found</option>
        </select>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search" className="p-2 border rounded flex-1" />
        <Link to="/posts/create" className="px-3 py-2 bg-blue-600 text-white rounded">Create</Link>
      </div>
      <ul className="space-y-3">
        {posts.map(p=> (
          <li key={p._id} className="p-3 bg-white rounded shadow">
            <Link to={`/posts/${p._id}`} className="flex justify-between">
              <div>
                <div className="font-bold">[{p.category}] {p.title}</div>
                <div className="text-sm text-gray-600">{p.description.slice(0,120)}...</div>
              </div>
              <div className="text-sm">{new Date(p.createdAt).toLocaleDateString()}</div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
