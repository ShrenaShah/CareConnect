import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function PostDetail(){
  const { id } = useParams()
  const [post,setPost] = useState(null)
  const [comments,setComments] = useState([])
  const [message,setMessage] = useState('')
  const [upvotes, setUpvotes] = useState([])
  const [isUpvoted, setIsUpvoted] = useState(false)
  const [isChangingStatus, setIsChangingStatus] = useState(false)

  const currentUser = JSON.parse(localStorage.getItem('user') || '{}')
  const navigate = useNavigate()

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await api.get(`/issues/${id}`)
        setPost(res.data)
        setUpvotes(res.data.upvotes || [])
        setIsUpvoted(res.data.upvotes?.includes(currentUser.id))
        const c = await api.get(`/comments/${id}`)
        setComments(c.data)
      }catch(err){
        console.error(err)
      }
    }
    fetch()
  }, [id, currentUser.id])

  const handleDelete = async () => {
    if(!confirm('Are you sure you want to delete this report?')) return
    try{
      await api.delete(`/issues/${id}`)
      navigate('/posts')
    }catch(err){
      console.error(err)
    }
  }

  const handleToggleUpvote = async () => {
    try {
      const res = await api.put(`/issues/${id}/upvote`)
      setUpvotes(res.data.upvotes)
      setIsUpvoted(res.data.upvotes.includes(currentUser.id))
    } catch (err) {
      console.error(err)
    }
  }

  const handleStatusChange = async (newStatus) => {
    setIsChangingStatus(true)
    try {
      const res = await api.put(`/issues/${id}/status`, { status: newStatus })
      setPost(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setIsChangingStatus(false)
    }
  }

  const handleComment = async (e)=>{
    e.preventDefault()
    if(!message.trim()) return
    try{
      const res = await api.post(`/comments/${id}`, { message })
      // Adding minimal user info for immediate display
      const newComment = { 
        ...res.data, 
        user: { name: currentUser.name, avatar: currentUser.avatar } 
      }
      setComments(prev=>[newComment, ...prev])
      setMessage('')
    }catch(err){
      console.error(err)
    }
  }

  if(!post) return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="h-12 w-12 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin mb-4"></div>
      <p className="text-gray-500 font-medium">Loading issue details...</p>
    </div>
  )

  const isOwner = currentUser.id === post.user?._id
  const isAdmin = currentUser.role === 'admin'

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-primary-600 mb-8 font-medium">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to feed
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="premium-card p-8 bg-white">
              <div className="flex items-center gap-2 mb-6">
                <span className="badge bg-primary-100 text-primary-700">{post.category}</span>
                <span className={`badge ${post.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700' : post.status === 'In Progress' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                  {post.status || 'Open'}
                </span>
              </div>
              
              <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{post.title}</h1>
              
              <div className="flex items-center gap-4 py-6 border-y border-gray-50 mb-6">
                 {post.user?.avatar ? (
                  <img src={post.user.avatar} className="h-12 w-12 rounded-full object-cover" />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-400">
                    {post.user?.name?.[0]}
                  </div>
                )}
                <div>
                  <div className="font-bold text-gray-900">{post.user?.name}</div>
                  <div className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</div>
                </div>
              </div>

              {post.image && (
                <div className="rounded-2xl overflow-hidden mb-8 border border-gray-100">
                  <img src={post.image} alt={post.title} className="w-full h-auto" />
                </div>
              )}

              <p className="text-gray-700 text-lg leading-relaxed mb-8 whitespace-pre-wrap">{post.description}</p>
              
              <div className="bg-gray-50 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Contact Info</div>
                    <div className="font-semibold text-gray-800">{post.contact}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button 
                    onClick={handleToggleUpvote}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${isUpvoted ? 'bg-primary-600 text-white shadow-lg shadow-primary-200' : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600'}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={isUpvoted ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {isUpvoted ? 'Supported' : 'Support Issue'} ({upvotes.length})
                  </button>
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div className="premium-card p-8 bg-white">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Discussions ({comments.length})</h3>
              
              <form onSubmit={handleComment} className="mb-10 group">
                <textarea 
                  value={message} 
                  onChange={e=>setMessage(e.target.value)} 
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder:text-gray-400" 
                  rows="3"
                  placeholder="Share your thoughts or offer help..." 
                />
                <div className="flex justify-end mt-4">
                  <button className="btn-primary py-2 px-8">Post Comment</button>
                </div>
              </form>

              <div className="space-y-6">
                {comments.map(c=> (
                  <div key={c._id} className="flex gap-4 group">
                    {c.user?.avatar ? (
                      <img src={c.user.avatar} className="h-10 w-10 rounded-full object-cover mt-1" />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-primary-50 text-primary-700 flex items-center justify-center font-bold mt-1">
                        {c.user?.name?.[0]}
                      </div>
                    )}
                    <div className="flex-1 bg-gray-50 rounded-2xl px-5 py-4 group-hover:bg-gray-100 transition-colors">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-sm text-gray-900">{c.user?.name}</span>
                        <span className="text-[10px] text-gray-400 font-medium uppercase">{new Date(c.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{c.message}</p>
                    </div>
                  </div>
                ))}
                {comments.length === 0 && (
                  <div className="text-center py-10">
                    <p className="text-gray-400 font-medium">No comments yet. Be the first to start the conversation!</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar Actions */}
          <div className="space-y-6">
            {(isOwner || isAdmin) && (
              <div className="premium-card p-6 bg-white space-y-4">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Admin Controls
                </h4>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Update Status</label>
                  <div className="grid grid-cols-1 gap-2">
                    {['Open', 'In Progress', 'Resolved'].map((status) => (
                      <button
                        key={status}
                        disabled={isChangingStatus}
                        onClick={() => handleStatusChange(status)}
                        className={`text-sm py-2 px-4 rounded-xl border font-semibold transition-all shadow-sm ${post.status === status ? 'bg-primary-600 text-white border-primary-600 active:scale-95' : 'bg-gray-50 text-gray-600 border-gray-100 hover:border-primary-200 hover:text-primary-600 hover:bg-white'}`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-[1px] bg-gray-100 my-4"></div>

                <div className="flex flex-col gap-2">
                  <button onClick={() => navigate(`/posts/edit/${id}`)} className="flex items-center justify-center gap-2 py-3 px-4 bg-amber-50 text-amber-700 rounded-xl font-bold hover:bg-amber-100 transition-colors shadow-sm">
                    Edit Report
                  </button>
                  <button onClick={handleDelete} className="flex items-center justify-center gap-2 py-3 px-4 bg-red-50 text-red-700 rounded-xl font-bold hover:bg-red-100 transition-colors shadow-sm">
                    Delete Report
                  </button>
                </div>
              </div>
            )}

            <div className="premium-card p-6 bg-gradient-to-br from-primary-600 to-primary-700 text-white shadow-xl shadow-primary-200">
               <h4 className="font-bold mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Community Alert
              </h4>
              <p className="text-primary-100 text-sm leading-relaxed mb-6">
                If this is a critical emergency, please contact local authorities directly. CareConnect is for community support and coordination.
              </p>
              <button 
                onClick={handleToggleUpvote}
                className="w-full py-3 bg-white/20 backdrop-blur-md rounded-xl font-bold hover:bg-white/30 transition-all border border-white/30"
              >
                {isUpvoted ? 'Highly Recommended' : 'Boost Visibility'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
