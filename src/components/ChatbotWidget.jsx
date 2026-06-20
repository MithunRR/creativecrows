'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MessageCircle, X, Sparkles } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * Floating chat widget — PLACEHOLDER.
 * The AI integration will be wired in later. For now this shows a friendly
 * panel that routes the user to the Contact page. To make it intelligent,
 * replace `handleSend` with a call to your AI endpoint and stream replies
 * into the `messages` state; keep the Contact fallback for low-confidence answers.
 */
export default function ChatbotWidget() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Launcher button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-brand-gradient text-white shadow-glow-lg"
        aria-label="Open chat assistant"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={24} />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle size={24} />
            </motion.span>
          )}
        </AnimatePresence>
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-accent-500" />
          </span>
        )}
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/10 bg-night-900/95 shadow-glow-lg backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 bg-brand-500/10 p-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white">
                <Sparkles size={20} />
              </span>
              <div>
                <p className="font-semibold text-white">Crow Assistant</p>
                <p className="text-xs font-medium text-emerald-400">● Online</p>
              </div>
            </div>

            <div className="space-y-3 p-4 text-sm">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/5 p-3 text-slate-200">
                Hi! 👋 I'm the Creative Crows assistant. I can help with questions about our
                services, projects and pricing.
              </div>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/5 p-3 text-slate-200">
                Our smart AI is getting ready. In the meantime, the fastest way to reach the team is
                right here 👇
              </div>
            </div>

            <div className="border-t border-white/10 p-4">
              <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                Contact the team
              </Link>
              <p className="mt-3 text-center text-xs text-slate-500">
                AI-powered answers coming soon
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
