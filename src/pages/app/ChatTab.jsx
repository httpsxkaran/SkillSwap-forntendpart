import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { io } from 'socket.io-client'
import API from '../../api/api'
import { useApp } from '../../context/AppContext'

let socket = null

export default function ChatTab() {
  const { user } = useApp()
  const [view, setView] = useState('list') // 'list' | 'requests' | 'chat'
  const [conversations, setConversations] = useState([])
  const [requests, setRequests] = useState({ incoming: [], outgoing: [] })
  const [activeConv, setActiveConv] = useState(null)
  const [messages, setMessages] = useState([])
  const [message, setMessage] = useState('')
  const [typing, setTyping] = useState(false)
  const [loading, setLoading] = useState(true)
  const bottomRef = useRef(null)
  const typingTimer = useRef(null)

  // Init socket + load data
  useEffect(() => {
    const token = localStorage.getItem('ss_token')

    // Connect socket
    socket = io('http://localhost:5000', { auth: { token } })
    socket.on('connect', () => console.log('Socket connected'))
    socket.on('message:new', (msg) => {
      setMessages(prev => [...prev, msg])
    })
    socket.on('typing:start', () => setTyping(true))
    socket.on('typing:stop', () => setTyping(false))
    socket.on('notification:message', () => {
      loadConversations()
    })

    loadConversations()
    loadRequests()

    return () => {
      socket?.disconnect()
      socket = null
    }
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const loadConversations = async () => {
    try {
      const { data } = await API.get('/chat/conversations')
      setConversations(data.conversations || [])
    } catch {}
    setLoading(false)
  }

  const loadRequests = async () => {
    try {
      const { data } = await API.get('/swaps')
      setRequests({ incoming: data.incoming || [], outgoing: data.outgoing || [] })
    } catch {}
  }

  const openConversation = async (conv) => {
    setActiveConv(conv)
    setView('chat')
    socket?.emit('conversation:join', conv._id)
    try {
      const { data } = await API.get(`/chat/conversations/${conv._id}/messages`)
      setMessages(data.messages || [])
    } catch {}
  }

  const sendMessage = () => {
    if (!message.trim() || !activeConv) return
    socket?.emit('message:send', { conversationId: activeConv._id, text: message })
    // Optimistic update
    setMessages(prev => [...prev, {
      _id: Date.now(),
      sender: { _id: user._id, name: user.name, username: user.username },
      text: message,
      createdAt: new Date().toISOString(),
    }])
    setMessage('')
    socket?.emit('typing:stop', activeConv._id)
  }

  const handleTyping = (val) => {
    setMessage(val)
    if (!activeConv) return
    socket?.emit('typing:start', activeConv._id)
    clearTimeout(typingTimer.current)
    typingTimer.current = setTimeout(() => socket?.emit('typing:stop', activeConv._id), 1500)
  }

  const handleRequest = async (id, status) => {
    try {
      await API.put(`/swaps/${id}`, { status })
      loadRequests()
      if (status === 'accepted') loadConversations()
    } catch (err) {
      console.error(err)
    }
  }

  const getOtherParticipant = (conv) => {
    return conv.participants?.find(p => p._id !== user?._id) || conv.participants?.[0]
  }

  // Chat view
  if (view === 'chat' && activeConv) {
    const other = getOtherParticipant(activeConv)
    const initials = other?.username?.slice(0,2).toUpperCase() || other?.name?.slice(0,2).toUpperCase() || 'SK'
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 14 }}>
          <button onClick={() => { setView('list'); setActiveConv(null) }} style={{ background: 'none', border: 'none', color: '#7A7670', cursor: 'pointer', fontSize: 18 }}>←</button>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: other?.avatarColor || '#C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, color: '#080808' }}>{initials}</div>
          <div>
            <div style={{ fontSize: 15, color: '#F0EDE8', fontWeight: 500 }}>{other?.name || other?.username}</div>
            <div style={{ fontSize: 11, color: typing ? '#C9A84C' : '#5DC8A5' }}>{typing ? 'typing...' : '● Active'}</div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#7A7670', fontSize: 13 }}>
              Start the conversation!
            </div>
          )}
          {messages.map(msg => {
            const isMe = msg.sender?._id === user?._id || msg.sender === user?._id
            return (
              <motion.div key={msg._id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                <div style={{ maxWidth: '75%', padding: '10px 14px', background: isMe ? '#C9A84C' : '#1a1a1a', color: isMe ? '#080808' : '#F0EDE8', fontSize: 13, lineHeight: 1.5, border: isMe ? 'none' : '1px solid rgba(255,255,255,0.07)' }}>
                  <p style={{ margin: 0 }}>{msg.text}</p>
                  <p style={{ margin: '4px 0 0', fontSize: 10, opacity: 0.6, textAlign: 'right' }}>
                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </motion.div>
            )
          })}
          <div ref={bottomRef} />
        </div>

        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 10 }}>
          <input value={message} onChange={e => handleTyping(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            style={{ flex: 1, padding: '11px 14px', background: '#111111', border: '1px solid rgba(255,255,255,0.08)', color: '#F0EDE8', fontSize: 13, outline: 'none', fontFamily: 'DM Sans, sans-serif' }}
          />
          <motion.button onClick={sendMessage} whileHover={{ backgroundColor: '#E8C96A' }} whileTap={{ scale: 0.95 }}
            style={{ padding: '11px 18px', background: '#C9A84C', border: 'none', color: '#080808', fontSize: 16, cursor: 'pointer' }}>→</motion.button>
        </div>
      </div>
    )
  }

  const pendingCount = requests.incoming.filter(r => r.status === 'pending').length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '20px 20px 0' }}>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, fontWeight: 400, color: '#F0EDE8', marginBottom: 16 }}>Messages</h2>
        <div style={{ display: 'flex', gap: 0, marginBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          {['list', 'requests'].map(t => (
            <button key={t} onClick={() => setView(t)}
              style={{ flex: 1, padding: '10px 0', background: 'none', border: 'none', borderBottom: view === t ? '2px solid #C9A84C' : '2px solid transparent', color: view === t ? '#C9A84C' : '#7A7670', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s', marginBottom: -1 }}>
              {t === 'list' ? 'Chats' : `Requests${pendingCount > 0 ? ` (${pendingCount})` : ''}`}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
        <AnimatePresence mode="wait">
          {view === 'list' ? (
            <motion.div key="chats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {loading && <div style={{ fontSize: 13, color: '#7A7670', padding: '20px 0' }}>Loading...</div>}
              {!loading && conversations.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <p style={{ fontSize: 14, color: '#7A7670' }}>No conversations yet</p>
                  <p style={{ fontSize: 12, color: '#555', marginTop: 8 }}>Accept a swap request to start chatting!</p>
                </div>
              )}
              {conversations.map((conv, i) => {
                const other = getOtherParticipant(conv)
                const initials = other?.username?.slice(0,2).toUpperCase() || other?.name?.slice(0,2).toUpperCase() || 'SK'
                return (
                  <motion.div key={conv._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                    onClick={() => openConversation(conv)}
                    style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}>
                    <div style={{ position: 'relative' }}>
                      <div style={{ width: 44, height: 44, borderRadius: '50%', background: other?.avatarColor || '#C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, color: '#080808' }}>{initials}</div>
                      {other?.isOnline && <div style={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: '50%', background: '#5DC8A5', border: '2px solid #0d0d0d' }} />}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                        <span style={{ fontSize: 14, color: '#F0EDE8' }}>{other?.name || other?.username}</span>
                        <span style={{ fontSize: 11, color: '#7A7670' }}>
                          {conv.updatedAt ? new Date(conv.updatedAt).toLocaleDateString() : ''}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: '#7A7670', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {conv.lastMessage?.text || 'Start chatting...'}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          ) : (
            <motion.div key="requests" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {requests.incoming.length === 0 && requests.outgoing.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <p style={{ fontSize: 14, color: '#7A7670' }}>No swap requests yet</p>
                </div>
              )}

              {requests.incoming.length > 0 && (
                <div style={{ marginBottom: 24 }}>
                  <div style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7A7670', marginBottom: 12 }}>Incoming</div>
                  {requests.incoming.map((req, i) => (
                    <RequestCard key={req._id} req={req} onRespond={handleRequest} isIncoming />
                  ))}
                </div>
              )}

              {requests.outgoing.length > 0 && (
                <div>
                  <div style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7A7670', marginBottom: 12 }}>Sent</div>
                  {requests.outgoing.map((req) => (
                    <RequestCard key={req._id} req={req} onRespond={handleRequest} isIncoming={false} />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function RequestCard({ req, onRespond, isIncoming }) {
  const person = isIncoming ? req.from : req.to
  const initials = person?.username?.slice(0,2).toUpperCase() || person?.name?.slice(0,2).toUpperCase() || 'SK'
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      style={{ background: '#111111', border: `1px solid ${req.status === 'pending' ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.06)'}`, padding: '18px', marginBottom: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: person?.avatarColor || '#C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, color: '#080808' }}>{initials}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, color: '#F0EDE8' }}>{person?.name || person?.username}</div>
          <div style={{ fontSize: 11, color: '#7A7670' }}>{new Date(req.createdAt).toLocaleDateString()}</div>
        </div>
        {req.status !== 'pending' && (
          <span style={{ fontSize: 11, padding: '4px 10px', background: req.status === 'accepted' ? 'rgba(93,200,165,0.15)' : 'rgba(226,75,74,0.15)', color: req.status === 'accepted' ? '#5DC8A5' : '#E24B4A', border: `1px solid ${req.status === 'accepted' ? 'rgba(93,200,165,0.3)' : 'rgba(226,75,74,0.3)'}`, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {req.status}
          </span>
        )}
      </div>

      {req.message && <p style={{ fontSize: 13, color: '#B8B3AA', marginBottom: 12, lineHeight: 1.6 }}>{req.message}</p>}

      <div style={{ display: 'flex', gap: 8, marginBottom: req.status === 'pending' && isIncoming ? 14 : 0 }}>
        <span style={{ fontSize: 11, padding: '4px 10px', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', color: '#C9A84C' }}>Offers: {req.skillOffered}</span>
        <span style={{ fontSize: 11, color: '#7A7670', alignSelf: 'center' }}>↔</span>
        <span style={{ fontSize: 11, padding: '4px 10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#B8B3AA' }}>Wants: {req.skillWanted}</span>
      </div>

      {req.status === 'pending' && isIncoming && (
        <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
          <motion.button whileHover={{ backgroundColor: '#5DC8A5', color: '#080808' }} whileTap={{ scale: 0.96 }}
            onClick={() => onRespond(req._id, 'accepted')}
            style={{ flex: 1, padding: '10px', background: 'transparent', border: '1px solid rgba(93,200,165,0.4)', color: '#5DC8A5', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s' }}>
            ✓ Accept
          </motion.button>
          <motion.button whileHover={{ backgroundColor: '#E24B4A', color: '#fff' }} whileTap={{ scale: 0.96 }}
            onClick={() => onRespond(req._id, 'declined')}
            style={{ flex: 1, padding: '10px', background: 'transparent', border: '1px solid rgba(226,75,74,0.4)', color: '#E24B4A', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s' }}>
            ✕ Decline
          </motion.button>
        </div>
      )}
    </motion.div>
  )
}
