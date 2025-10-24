import React from 'react'
import { MessageSquare } from 'lucide-react'
import config from './config'

/**
 * Floating WhatsApp button.
 * - Reads phone number from src/config.js (E.164 or without +)
 * - Opens a wa.me link with a prefilled message.
 * - Use target _blank to open in new tab.
 */
export default function WhatsAppButton(){
  const phone = (config.WHATSAPP_PHONE || '').replace(/\D/g, '')
  const message = encodeURIComponent(config.WHATSAPP_MESSAGE || 'Hola! Quiero más información.')
  const href = phone ? `https://wa.me/${phone}?text=${message}` : `https://wa.me/?text=${message}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir chat de WhatsApp"
      className="fixed z-50 right-5 bottom-5 shadow-lg hover:shadow-xl transition-all"
    >
      <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-green-500 to-green-600 text-white">
        <MessageSquare className="w-6 h-6" />
      </div>
    </a>
  )
}