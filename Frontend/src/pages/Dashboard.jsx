import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'

export default function Dashboard(){
  const [posts,setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await api.get('/issues/user/my-posts')
        setPosts(res.data.issues || [])
      }catch(err){
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  },[])

  const handleDelete = async (postId) => {
    if(!confirm('Are you sure you want to delete this report?')) return
    try{
      await api.delete(`/issues/${postId}`)
      setPosts(prev => prev.filter(p => p._id !== postId))
    }catch(err){
      console.error(err)
    }
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
           {user.avatar ? (
            <img src={user.avatar} className="h-16 w-16 rounded-2xl object-cover shadow-lg shadow-primary-100" />
          ) : (
            <div className="h-16 w-16 rounded-2xl bg-primary-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-primary-100">
              {user.name?.[0]}
            </div>
          )}
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-1">Welcome, {user.name}</h2>
            <p className="text-gray-500 font-medium">Manage your community contributions and reports</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="text-2xl font-bold text-primary-600">{posts.length}</div>
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Reports</div>
          </div>
          <button onClick={() => navigate('/posts/create')} className="btn-primary flex items-center gap-2 py-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            New Post
          </button>
        </div>
      </div>

      <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-4">
        <h3 className="text-xl font-bold text-gray-900">Your Contributions</h3>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1,2,3].map(n => <div key={n} className="h-24 bg-gray-100 animate-pulse rounded-2xl"></div>)}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <div className="bg-primary-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No reports yet</h3>
          <p className="text-gray-500 mb-8 max-w-xs mx-auto">Build a better community by reporting local issues or offering help.</p>
          <button onClick={() => navigate('/posts/create')} className="btn-primary">Create Your First Post</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {posts.map(p=> (
            <div key={p._id} className="premium-card p-6 bg-white hover:bg-gray-50/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group">
              <div className="flex items-start gap-5">
                <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-gray-100 border border-gray-100">
                  {p.image ? (
                    <img src={p.image} className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-gray-300 bg-gray-50">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary-600 bg-primary-50 px-2 py-0.5 rounded-md">{p.category}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${p.status === 'Resolved' ? 'bg-emerald-50 text-emerald-600' : p.status === 'In Progress' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                      {p.status || 'Open'}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-1">{p.title}</h4>
                   <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {new Date(p.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 self-end md:self-center">
                <button onClick={() => navigate(`/posts/${p._id}`)} className="p-2 text-gray-400 hover:text-primary-600 hover:bg-white rounded-xl transition-all shadow-sm md:shadow-none bg-white md:bg-transparent">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
                <button onClick={() => navigate(`/posts/edit/${p._id}`)} className="p-2 text-gray-400 hover:text-amber-600 hover:bg-white rounded-xl transition-all shadow-sm md:shadow-none bg-white md:bg-transparent">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button onClick={() => handleDelete(p._id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-white rounded-xl transition-all shadow-sm md:shadow-none bg-white md:bg-transparent">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
