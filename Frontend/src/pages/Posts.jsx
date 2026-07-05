import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { Link } from 'react-router-dom'

export default function Posts(){
  const [posts,setPosts] = useState([])
  const [category,setCategory] = useState('')
  const [search,setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchPosts = async ()=>{
    setLoading(true)
    try{
      const res = await api.get('/issues', { 
        params: { 
          category: category || undefined,
          search: search || undefined
        } 
      })
      setPosts(res.data.issues || [])
    }catch(err){
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(()=>{
    fetchPosts()
  },[category])

  const handleSearchClick = (e) => {
    e?.preventDefault()
    fetchPosts()
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'Resolved': return 'bg-emerald-100 text-emerald-700'
      case 'In Progress': return 'bg-amber-100 text-amber-700'
      default: return 'bg-blue-100 text-blue-700'
    }
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Community Feed</h1>
          <p className="text-gray-500">Discover and support local initiatives</p>
        </div>
        
        <form onSubmit={handleSearchClick} className="flex flex-wrap gap-3">
          <select 
            value={category} 
            onChange={e=>setCategory(e.target.value)} 
            className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none font-medium shadow-sm transition-all"
          >
            <option value="">All Categories</option>
            <option>Blood</option>
            <option>Food</option>
            <option>Education</option>
            <option>Medical</option>
            <option>Lost & Found</option>
          </select>
          <div className="relative flex-1 min-w-[200px]">
             <input 
              value={search} 
              onChange={e=>setSearch(e.target.value)} 
              placeholder="Search by title or description..." 
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none shadow-sm transition-all" 
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button type="submit" className="btn-primary py-2.5 px-6">
            Search
          </button>
        </form>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1,2,3,4,5,6].map(n => (
            <div key={n} className="h-80 bg-gray-100 animate-pulse rounded-2xl"></div>
          ))}
        </div>
      ) : posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(p=> (
            <Link to={`/posts/${p._id}`} key={p._id} className="premium-card group overflow-hidden flex flex-col">
              {p.image ? (
                <div className="h-48 overflow-hidden relative">
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={p.title} />
                  <div className="absolute top-4 right-4">
                    <span className={`badge ${getStatusColor(p.status)} shadow-sm`}>{p.status || 'Open'}</span>
                  </div>
                </div>
              ) : (
                <div className="h-48 bg-gray-50 flex items-center justify-center relative">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div className="absolute top-4 right-4">
                    <span className={`badge ${getStatusColor(p.status)} shadow-sm`}>{p.status || 'Open'}</span>
                  </div>
                </div>
              )}
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600 bg-primary-50 px-2 py-0.5 rounded">
                    {p.category}
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium tracking-wide">•</span>
                   <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">
                    {new Date(p.createdAt).toLocaleDateString()}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 line-clamp-1">{p.title}</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed flex-1">{p.description}</p>
                
                <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                   <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-sm bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                      {p.user?.avatar ? <img src={p.user.avatar} className="h-full w-full rounded-sm object-cover" /> : p.user?.name?.[0]}
                    </div>
                    <span className="text-xs font-medium text-gray-700">{p.user?.name}</span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-gray-400 group-hover:text-primary-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={p.upvotes?.length > 0 ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span className="text-sm font-bold">{p.upvotes?.length || 0}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No issues found</h3>
          <p className="text-gray-500">Try adjusting your filters or search keywords.</p>
        </div>
      )}
    </div>
  )
}
