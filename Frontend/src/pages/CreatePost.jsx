import React, { useState, useEffect } from 'react'
import api from '../api/axios'
import { useNavigate, useParams } from 'react-router-dom'

export default function CreatePost(){
  const { id } = useParams()
  const [title,setTitle] = useState('')
  const [category,setCategory] = useState('')
  const [description,setDescription] = useState('')
  const [contact,setContact] = useState('')
  const [image,setImage] = useState(null)
  const navigate = useNavigate()

  useEffect(()=>{
    if(!id) return
    const fetch = async ()=>{
      try{
        const res = await api.get(`/issues/${id}`)
        const data = res.data
        setTitle(data.title || '')
        setCategory(data.category || '')
        setDescription(data.description || '')
        setContact(data.contact || '')
      }catch(err){
        console.error(err)
      }
    }
    fetch()
  },[id])

  const handleSubmit = async (e)=>{
    e.preventDefault()
    try{
      const form = new FormData()
      form.append('title', title)
      form.append('category', category)
      form.append('description', description)
      form.append('contact', contact)
      if(image) form.append('image', image)
      if(id){
        await api.put(`/issues/${id}`, form, { headers: { 'Content-Type': 'multipart/form-data' } })
      } else {
        await api.post('/issues', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      }
      navigate('/posts')
    }catch(err){
      console.error(err)
    }
  }

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl mb-4">{id ? 'Edit Post' : 'Create Post'}</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full p-2 border rounded" placeholder="Title" />
        <select value={category} onChange={e=>setCategory(e.target.value)} className="w-full p-2 border rounded">
          <option value="">Select category</option>
          <option>Blood</option>
          <option>Food</option>
          <option>Education</option>
          <option>Medical</option>
          <option>Lost & Found</option>
        </select>
        <textarea value={description} onChange={e=>setDescription(e.target.value)} className="w-full p-2 border rounded" placeholder="Description" />
        <input value={contact} onChange={e=>setContact(e.target.value)} className="w-full p-2 border rounded" placeholder="Contact information" />
        <input type="file" onChange={e=>setImage(e.target.files[0])} />
        <button className="w-full bg-blue-600 text-white p-2 rounded">Publish</button>
      </form>
    </div>
  )
}
