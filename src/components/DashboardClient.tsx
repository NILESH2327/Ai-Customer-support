'use client'

import React, { useEffect } from 'react'
import { motion } from "motion/react"
import { useRouter } from 'next/navigation';
import { useState } from "react"
import axios from 'axios';

function DashboardClient({ ownerId }: { ownerId: string }) {
  const navigate = useRouter();
  const [buisnessName, setBuisnessName] = useState('');
  const [supportEmail, setSupportEmail] = useState('');
  const [knowledge, setKnowledge] = useState('');
  const [loading, setLoading] = useState(false);
  const [saved,setSaved]= useState(false);

  const handleSave = async () => {
    setLoading(true);
   
    try {
      const result = await axios.post('/api/settings', {
        ownerId,
        buisnessName, // ✅ FIXED
        supportEmail,
        knowledge
      });

      console.log(result.data);
      setLoading(false);
       setSaved(true);
       setTimeout(()=>setSaved(false),3000)

    } catch (err) {
      console.error('Failed to save settings', err);
      setLoading(false);
    }
  }
  
  useEffect(()=>{
    if(ownerId){
      const handleGetDetails= async ()=>{
     try {
      const result = await axios.post('/api/settings/get', {
        ownerId,
      });
      setBuisnessName(result.data.buisnessName);
      setSupportEmail(result.data.supportEmail);
      setKnowledge(result.data.knowledge);
      
      

     } catch (err) {
      console.error('Failed to save settings', err);
     
    }
  }

      handleGetDetails()

    }
  },[ownerId])


  return (
    <div className='min-h-screen bg-zinc-50 text-zinc-900'>

      {/* ✅ NAVBAR */}
      <motion.div
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
        className='fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200'
      >
        <div className='max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between'>

          <div
            className='text-lg font-semibold tracking-tight cursor-pointer'
            onClick={() => navigate.push("/")}
          >
            Support <span className='text-zinc-400'>AI</span>
          </div>

          <button className='px-4 py-2 rounded-lg border border-zinc-300 text-sm hover:bg-zinc-100 transition'
          onClick={()=>navigate.push("/embed")}>
            Embed chatbot
          </button>

        </div>
      </motion.div>

      {/* ✅ MAIN CONTENT */}
      <div className='pt-24 pb-10 px-4 flex justify-center'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className='w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-zinc-200 p-6 sm:p-10'
        >

          {/* HEADER */}
          <div className='mb-8'>
            <h1 className='text-2xl font-semibold'>ChatBot Settings</h1>
            <p className='text-zinc-500 mt-1 text-sm'>
              Manage your AI chatbot knowledge and business details
            </p>
          </div>

          {/* BUSINESS DETAILS */}
          <div className='mb-8'>
            <h2 className='text-lg font-medium mb-4'>Business Details</h2>

            <div className='space-y-4'>
              <input
                type="text"
                placeholder='Business Name'
                value={buisnessName}
                onChange={(e) => setBuisnessName(e.target.value)}
                className='w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/80'
              />

              <input
                type="email"
                placeholder='Support Email'
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                className='w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/80'
              />
            </div>
          </div>

          {/* KNOWLEDGE BASE */}
          <div className='mb-8'>
            <h2 className='text-lg font-medium mb-2'>Knowledge Base</h2>
            <p className='text-sm text-zinc-500 mb-4'>
              Add FAQs, policies, delivery info, refunds, etc.
            </p>

            <textarea
              value={knowledge}
              onChange={(e) => setKnowledge(e.target.value)}
              placeholder={`Example:
1. Refund policy: 7 days return available
2. Delivery time: 3-5 working days
3. Cash on delivery available
4. Support hours: 9AM-6PM`}
              className='w-full h-40 rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/80 resize-none'
            />
          </div>

          {/* SAVE BUTTON */}
          <div className='flex items-center gap-5'>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              disabled={loading}
              onClick={handleSave}
              className='px-6 py-3 rounded-xl bg-black text-white text-sm font-medium hover:bg-zinc-800 transition disabled:opacity-60'
            >
              {loading ? 'Saving...' : 'Save'}
            </motion.button>
           
           {saved && 
            <motion.span
            initial={{opacity:0,y:6}}
            animate={{opacity:1 ,y:0}}
            className='text-sm font-medium text-emerald-600'
            >
              Settings saved..
            </motion.span>
           }

          </div>

        </motion.div>
      </div>
    </div>
  )
}

export default DashboardClient;