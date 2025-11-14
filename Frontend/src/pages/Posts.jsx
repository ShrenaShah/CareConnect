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
        const res = await api.get('/issues', { params: { category: category || undefined } })
        setPosts(res.data)
      }catch(err){
        console.error(err)
      }
    }
    fetch()
  },[category])

  const handleSearchClick = async () => {
    try{
      if(!search) {
        const res = await api.get('/issues', { params: { category: category || undefined } })
        setPosts(res.data)
        return
      }
      const res = await api.get('/issues/search', { params: { title: search } })
      setPosts(res.data)
    }catch(err){
      console.error(err)
    }
  }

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
        <input value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter'){ e.preventDefault(); handleSearchClick() } }} placeholder="Search" className="p-2 border rounded flex-1" />
        <button onClick={handleSearchClick} title="Search" className="px-3 py-2 bg-blue-600 text-white rounded flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.9 14.32a8 8 0 111.414-1.414l4.387 4.386a1 1 0 01-1.414 1.415l-4.387-4.387zM8 14a6 6 0 100-12 6 6 0 000 12z" clipRule="evenodd" />
          </svg>
        </button>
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
