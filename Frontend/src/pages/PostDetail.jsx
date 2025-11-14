import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function PostDetail(){
  const { id } = useParams()
  const [post,setPost] = useState(null)
  const [comments,setComments] = useState([])
  const [message,setMessage] = useState('')

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const res = await api.get(`/issues/${id}`)
        setPost(res.data)
        const c = await api.get(`/comments/${id}`)
        setComments(c.data)
      }catch(err){
        console.error(err)
      }
    }
    fetch()
  },[id])

  const navigate = useNavigate()

  const currentUser = JSON.parse(localStorage.getItem('user') || 'null')

  const handleDelete = async () => {
    if(!confirm('Delete this post?')) return
    try{
      await api.delete(`/issues/${id}`)
      navigate('/posts')
    }catch(err){
      console.error(err)
    }
  }

  const handleEdit = () => {
    navigate(`/posts/edit/${id}`)
  }

  const handleComment = async (e)=>{
    e.preventDefault()
    try{
      const res = await api.post(`/comments/${id}`, { message })
      setComments(prev=>[res.data, ...prev])
      setMessage('')
    }catch(err){
      console.error(err)
    }
  }

  if(!post) return <div>Loading...</div>

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
          <div className="text-sm text-gray-600 mb-4">{post.category} • Posted by {post.user?.name || 'Unknown'}</div>
        </div>
        {currentUser && post.user && currentUser._id === post.user._id && (
          <div className="flex gap-2">
            <button onClick={handleEdit} className="px-2 py-1 bg-yellow-400 text-white rounded">Edit</button>
            <button onClick={handleDelete} className="px-2 py-1 bg-red-600 text-white rounded">Delete</button>
          </div>
        )}
      </div>
      <p className="mb-4">{post.description}</p>
      <div className="mb-4"><strong>Contact:</strong> {post.contact}</div>

      <section>
        <h3 className="text-xl mb-2">Comments</h3>
        <form onSubmit={handleComment} className="mb-4">
          <textarea value={message} onChange={e=>setMessage(e.target.value)} className="w-full border p-2 rounded mb-2" placeholder="Write a comment" />
          <button className="px-3 py-2 bg-blue-600 text-white rounded">Reply</button>
        </form>
        <ul className="space-y-3">
          {comments.map(c=> (
            <li key={c._id} className="p-3 bg-gray-50 rounded">
              <div className="text-sm font-semibold">{c.user?.name || 'User'}</div>
              <div className="text-sm text-gray-700">{c.message}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
