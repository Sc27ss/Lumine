import React from 'react'
import UserComponent from './UserComponent'
import WhatsAppButton from './components/WhatsAppButton'

export default function App(){
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Lúmine Academy - Demo</h1>
          <nav className="text-sm text-slate-600">Proyecto listo para Vercel</nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        <section className="bg-white rounded-lg shadow-sm p-6 mt-6">
          <h2 className="text-lg font-medium mb-4">Tu componente</h2>
          <UserComponent />
        </section>
      </main>

      <footer className="max-w-4xl mx-auto p-4 text-center text-sm text-slate-500">
        Hecho por tu asistente — revisa <code>src/config.js</code> para cambiar el número de WhatsApp.
      </footer>

      <WhatsAppButton />
    </div>
  )
}