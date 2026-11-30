import React, { useState } from 'react';
import { Send, Mail, MailOpen } from 'lucide-react';
import { messagesData } from '../data/mockData';

export default function Mensajes() {
  const [messages, setMessages] = useState(messagesData);
  const [selected, setSelected] = useState(messagesData[0]);
  const [reply, setReply] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleSelect = (msg) => {
    setSelected(msg);
    setSentNotice(false);
    setMessages((prev) =>
      prev.map((m) => (m.id === msg.id ? { ...m, unread: false } : m))
    );
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setReply('');
    setSentNotice(true);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-3 min-h-[500px] shadow-sm">
      <div className="border-r border-slate-200 divide-y divide-slate-100">
        {messages.map((msg) => (
          <button
            key={msg.id}
            onClick={() => handleSelect(msg)}
            className={`w-full text-left p-4 transition hover:bg-slate-50 ${
              selected.id === msg.id ? 'bg-brand-50/60 border-l-4 border-brand-500' : ''
            }`}
          >
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                {msg.unread ? <Mail className="w-3.5 h-3.5 text-brand-600" /> : <MailOpen className="w-3.5 h-3.5" />}
                {msg.sender}
              </span>
              <span>{msg.time}</span>
            </div>
            <p className="text-sm font-bold text-slate-800 truncate">{msg.subject}</p>
            <p className="text-xs text-slate-500 truncate mt-0.5">{msg.preview}</p>
          </button>
        ))}
      </div>

      <div className="md:col-span-2 p-6 flex flex-col justify-between">
        <div>
          <div className="border-b border-slate-100 pb-4 mb-4">
            <span className="text-xs font-semibold text-brand-700 bg-brand-50 px-2.5 py-1 rounded">
              {selected.role}
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-2">{selected.subject}</h3>
            <p className="text-xs text-slate-500 mt-1">De: {selected.sender} • {selected.time}</p>
          </div>
          <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
            {selected.body}
          </p>
        </div>

        <form onSubmit={handleSend} className="mt-6 pt-4 border-t border-slate-100">
          {sentNotice && (
            <p className="text-xs text-emerald-600 font-semibold mb-2">
              ✓ Respuesta enviada correctamente a {selected.sender}.
            </p>
          )}
          <div className="flex gap-2">
            <input
              type="text"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Escribe una respuesta rápida..."
              className="flex-1 border border-slate-200 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-brand-500"
            />
            <button
              type="submit"
              className="btn-primary bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition"
            >
              <Send className="w-4 h-4" /> Enviar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
