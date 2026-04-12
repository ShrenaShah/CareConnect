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
  const [imagePreview, setImagePreview] = useState(null)
  const [loading, setLoading] = useState(false)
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
        if(data.image) setImagePreview(data.image)
      }catch(err){
        console.error(err)
      }
    }
    fetch()
  },[id])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e)=>{
    e.preventDefault()
    setLoading(true)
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
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">{id ? 'Refine Report' : 'Report an Issue'}</h2>
          <p className="text-gray-500">Provide accurate details to help the community respond faster.</p>
        </div>

        <div className="premium-card p-8 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Report Title</label>
              <input 
                value={title} 
                onChange={e=>setTitle(e.target.value)} 
                required
                className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all shadow-sm" 
                placeholder="What's the main concern?" 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Category</label>
                <select 
                  value={category} 
                  onChange={e=>setCategory(e.target.value)} 
                  required
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all shadow-sm"
                >
                  <option value="">Select category</option>
                  <option>Blood</option>
                  <option>Food</option>
                  <option>Education</option>
                  <option>Medical</option>
                  <option>Lost & Found</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Contact Info</label>
                <input 
                  value={contact} 
                  onChange={e=>setContact(e.target.value)} 
                  required
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all shadow-sm" 
                  placeholder="Phone or email" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Detailed Description</label>
              <textarea 
                value={description} 
                onChange={e=>setDescription(e.target.value)} 
                required
                rows="4"
                className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all shadow-sm" 
                placeholder="Explain the situation in detail..." 
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Evidence / Photo</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-100 border-dashed rounded-xl bg-gray-50 hover:bg-white transition-colors group">
                <div className="space-y-1 text-center">
                  {imagePreview ? (
                     <div className="relative inline-block">
                        <img src={imagePreview} className="h-32 w-auto rounded-lg shadow-md mb-2 object-cover" />
                        <button type="button" onClick={() => {setImage(null); setImagePreview(null)}} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:scale-110 transition-transform">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                     </div>
                  ) : (
                    <svg className="mx-auto h-12 w-12 text-gray-300 group-hover:text-primary-400 transition-colors" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-bold text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500">
                      <span>{imagePreview ? 'Change image' : 'Upload an image'}</span>
                      <input type="file" className="sr-only" onChange={handleImageChange} />
                    </label>
                    {!imagePreview && <p className="pl-1">or drag and drop</p>}
                  </div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">PNG, JPG, GIF up to 5MB</p>
                </div>
              </div>
            </div>

            <button 
              disabled={loading}
              className={`w-full py-4 px-6 mt-4 rounded-xl text-white font-bold bg-primary-600 hover:bg-primary-700 shadow-lg shadow-primary-200 active:scale-95 transition-all flex items-center justify-center gap-2 ${loading ? 'opacity-70' : ''}`}
            >
              {loading ? (
                <>
                  <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  {id ? 'Saving Changes...' : 'Publishing Report...'}
                </>
              ) : (id ? 'Update Report' : 'Submit Report')}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
