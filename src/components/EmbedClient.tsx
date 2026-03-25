'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'motion/react'

function EmbedClient({ ownerId }: { ownerId: string }) {
  const navigate = useRouter();
  const [copied, setCopied] = useState(false)

  const embedCode = `<script
  src="${process.env.NEXT_PUBLIC_APP_URL}/chatbot.js" 
  data-owner-id="${ownerId}">
</script>`

  const copyCode = () => {
    navigator.clipboard.writeText(embedCode)
    setCopied(true);
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 text-zinc-900'>

      {/* NAVBAR */}
      <div className='sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-zinc-200'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between'>

          <div
            className='text-lg font-semibold tracking-tight cursor-pointer hover:opacity-80 transition'
            onClick={() => navigate.push("/")}
          >
            Support <span className='text-zinc-400'>AI</span>
          </div>

          <button
            className='px-4 py-2 rounded-lg border border-zinc-300 text-sm hover:bg-zinc-100 transition'
            onClick={() => navigate.push("/dashboard")}
          >
            Back to Dashboard
          </button>

        </div>
      </div>

      {/* MAIN */}
      <div className='flex justify-center px-4 py-10 sm:py-14'>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='w-full max-w-4xl bg-white rounded-2xl shadow-xl border border-zinc-200 p-6 sm:p-10'
        >

          {/* HEADER */}
          <h1 className='text-2xl font-semibold mb-2'>Embed Chatbot</h1>
          <p className='text-sm text-zinc-500 mb-6'>
            Copy and paste this code before <code className='bg-zinc-100 px-1 rounded'>&lt;/body&gt;</code>
          </p>

          {/* CODE BLOCK */}
          <div className='relative bg-zinc-900 text-zinc-100 rounded-xl p-4 sm:p-5 text-sm font-mono mb-10 shadow-inner'>
            <pre className='overflow-x-auto whitespace-pre-wrap break-words'>{embedCode}</pre>

            <button
              className='absolute top-3 right-3 bg-white text-zinc-900 text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-zinc-200 transition shadow-sm'
              onClick={copyCode}
            >
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>

          {/* STEPS */}
          <ol className='space-y-3 text-sm text-zinc-600 list-decimal list-inside mb-12'>
            <li>Copy the embed script</li>
            <li>Paste it before the closing body tag</li>
            <li>Reload your website</li>
          </ol>

          {/* PREVIEW */}
          <div>
            <h1 className='text-lg font-medium mb-2'>Live Preview</h1>
            <p className='text-sm text-zinc-500 mb-6'>
              This is how the chatbot will appear on your website
            </p>

            <div className='rounded-xl border border-zinc-300 bg-white shadow-md overflow-hidden'>

              {/* FAKE BROWSER */}
              <div className='flex items-center gap-2 px-4 h-9 bg-zinc-100 border-b border-zinc-200'>
                <span className='w-2.5 h-2.5 rounded-full bg-red-400' />
                <span className='w-2.5 h-2.5 rounded-full bg-yellow-400' />
                <span className='w-2.5 h-2.5 rounded-full bg-green-400' />
                <span className='ml-4 text-xs text-zinc-500'>Your-website.com</span>
              </div>

              {/* PREVIEW AREA */}
              <div className='relative h-64 sm:h-72 p-6 text-zinc-400 text-sm bg-gradient-to-br from-white to-zinc-50'>
                Your website goes here

                {/* CHATBOX */}
                <div className='absolute bottom-24 right-6 w-64 bg-white rounded-xl shadow-xl border border-zinc-200 overflow-hidden animate-fade-in'>

                  <div className='bg-black text-white text-xs px-3 py-2 flex justify-between items-center'>
                    <span>Customer Support</span>
                    <span className='cursor-pointer hover:opacity-70'>✕</span>
                  </div>

                  <div className='p-3 space-y-2 bg-zinc-50'>

                    <div className='bg-zinc-200 text-zinc-800 text-xs px-3 py-2 rounded-lg w-fit'>
                      hi! how can I help you?
                    </div>

                    <div className='bg-black text-white text-xs px-3 py-2 rounded-lg ml-auto w-fit'>
                      what is the return policy?
                    </div>

                  </div>

                </div>

                {/* FLOATING BUTTON */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="
                    absolute bottom-6 right-6
                    w-14 h-14 rounded-full
                    bg-black text-white
                    flex items-center justify-center
                    shadow-2xl
                    cursor-pointer
                  "
                >
                  💬
                </motion.div>

              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}

export default EmbedClient;