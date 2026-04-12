import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [bio, setBio] = useState('');
  const [phone, setPhone] = useState('');
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });
  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/users/profile');
        const data = res.data;
        setUser(data);
        setName(data.name || '');
        setCity(data.city || '');
        setBio(data.bio || '');
        setPhone(data.phone || '');
        if (data.avatar) setAvatarPreview(data.avatar);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ type: '', text: '' });
    try {
      const form = new FormData();
      form.append('name', name);
      form.append('city', city);
      form.append('bio', bio);
      form.append('phone', phone);
      if (avatar) form.append('avatar', avatar);

      const res = await api.put('/users/profile', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      localStorage.setItem('user', JSON.stringify(res.data));
      setMsg({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setMsg({ type: 'error', text: 'Failed to update profile.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center py-20">
      <div className="h-10 w-10 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Personal Account</h2>
        
        <div className="premium-card overflow-hidden">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 h-32 relative"></div>
          
          <form onSubmit={handleSubmit} className="p-8 pt-0 -mt-12 relative space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end gap-6 mb-8">
              <div className="relative group">
                <div className="h-32 w-32 rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-gray-100">
                  {avatarPreview ? (
                    <img src={avatarPreview} className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-4xl font-bold text-gray-300">
                      {name?.[0]?.toUpperCase()}
                    </div>
                  )}
                </div>
                <label className="absolute inset-0 bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-3xl">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <input type="file" className="sr-only" onChange={handleAvatarChange} />
                </label>
              </div>
              
              <div className="pb-2">
                <h3 className="text-2xl font-bold text-gray-900">{name}</h3>
                <p className="text-gray-500 font-medium">{user?.email}</p>
              </div>
            </div>

            {msg.text && (
              <div className={`p-4 rounded-xl text-sm font-bold flex items-center gap-2 ${msg.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                {msg.type === 'success' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                )}
                {msg.text}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Display Name</label>
                <input 
                  value={name} 
                  onChange={e=>setName(e.target.value)} 
                  required
                  className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all shadow-sm" 
                  placeholder="Your Name" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Location / City</label>
                <input 
                  value={city} 
                  onChange={e=>setCity(e.target.value)} 
                  className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all shadow-sm" 
                  placeholder="Where are you based?" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Phone Number</label>
                <input 
                  value={phone} 
                  onChange={e=>setPhone(e.target.value)} 
                  className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all shadow-sm" 
                  placeholder="+91 XXXXX XXXXX" 
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Account Role</label>
                <div className="w-full px-5 py-3 bg-gray-100 border border-gray-200 text-gray-500 rounded-xl cursor-not-allowed font-medium select-none">
                  {user?.role === 'admin' ? 'Community Administrator' : 'Community Member'}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Bio / About You</label>
              <textarea 
                value={bio} 
                onChange={e=>setBio(e.target.value)} 
                rows="3"
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all shadow-sm" 
                placeholder="Tell the community a bit about yourself..." 
              />
            </div>

            <div className="flex justify-end pt-4">
              <button 
                disabled={saving}
                className={`btn-primary px-10 py-4 text-center font-bold shadow-xl shadow-primary-100 flex items-center justify-center gap-2 ${saving ? 'opacity-70' : ''}`}
              >
                {saving ? (
                  <>
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Saving Changes...
                  </>
                ) : 'Save Profile'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
