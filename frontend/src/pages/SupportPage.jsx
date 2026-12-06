import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Ticket, MessageSquare, Calendar, Phone, MapPin,
  Send, CheckCircle2
} from 'lucide-react';

export default function SupportPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = ['ticket', 'chat', 'appointment'].includes(searchParams.get('tab'))
    ? searchParams.get('tab')
    : 'ticket';

  const [activeTab, setActiveTab] = useState(initialTab);
  const [ticketForm, setTicketForm] = useState({
    name: '',
    contact: '',
    priority: 'Normal',
    subject: '',
    details: '',
  });
  const [ticketCreated, setTicketCreated] = useState(null);

  const [apptForm, setApptForm] = useState({
    name: '',
    contact: '',
    serviceArea: 'Computer Repairs',
    date: '',
    timeSlot: '09:00 - 11:00',
    notes: '',
  });
  const [apptBooked, setApptBooked] = useState(null);

  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'agent',
      text: 'Hello! Welcome to TT UNIK IT SOLUTIONS support. How can we help with repairs, websites, networking, or credit orders today?',
    },
  ]);

  useEffect(() => {
    const t = searchParams.get('tab');
    if (['ticket', 'chat', 'appointment'].includes(t)) {
      setActiveTab(t);
    }
  }, [searchParams]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    const id = `TKT-${Math.floor(10000 + Math.random() * 90000)}`;
    setTicketCreated(id);
  };

  const handleApptSubmit = (e) => {
    e.preventDefault();
    const code = `APT-${Math.floor(10000 + Math.random() * 90000)}`;
    setApptBooked(code);
  };

  const handleChatSend = (e) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      {
        from: 'agent',
        text: 'Thanks for your message! Our desk at Tirelo Business Park (Tel: 015 619 0072 | 061 486 5651) has received it—you can also open a ticket or book an appointment slot right here.',
      },
    ]);
    setChatInput('');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#0b1320] via-[#0B4DA2] to-[#1D63B8] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Contacts & Support Desk</h1>
            <p className="mt-2 text-sm text-slate-100">
              Open a support ticket, start a live chat, or schedule an appointment with TT UNIK IT SOLUTIONS.
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 text-xs space-y-1.5">
            <div className="flex items-center gap-2 font-semibold">
              <MapPin className="w-4 h-4 text-amber-300" />
              <span>Tirelo Business Park, Mabulela Atok (HQ)</span>
            </div>
            <div className="flex items-center gap-2 font-semibold">
              <Phone className="w-4 h-4 text-amber-300" />
              <span>Tel: 015 619 0072 | 061 486 5651</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Mode Switcher */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <button
            type="button"
            onClick={() => switchTab('ticket')}
            className={`flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-extrabold text-xs sm:text-sm border transition ${
              activeTab === 'ticket'
                ? 'bg-[#0B4DA2] text-white border-[#0B4DA2] shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#0B4DA2]'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>Open a Ticket</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('chat')}
            className={`flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-extrabold text-xs sm:text-sm border transition ${
              activeTab === 'chat'
                ? 'bg-[#0B4DA2] text-white border-[#0B4DA2] shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#0B4DA2]'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Live Chat</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('appointment')}
            className={`flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-extrabold text-xs sm:text-sm border transition ${
              activeTab === 'appointment'
                ? 'bg-[#0B4DA2] text-white border-[#0B4DA2] shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#0B4DA2]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Open a Ticket */}
        {activeTab === 'ticket' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
            <h2 className="text-xl font-black text-slate-900">Open a Support Ticket</h2>
            <p className="text-sm text-slate-600 mt-1">
              Log a repair, order, technical, or account issue for tracking.
            </p>

            {ticketCreated && (
              <div className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  Ticket <strong>{ticketCreated}</strong> created! Keep this reference handy when calling{' '}
                  <strong>015 619 0072</strong>.
                </span>
              </div>
            )}

            <form onSubmit={handleTicketSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={ticketForm.name}
                  onChange={(e) => setTicketForm({ ...ticketForm, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone or Email *</label>
                <input
                  type="text"
                  required
                  value={ticketForm.contact}
                  onChange={(e) => setTicketForm({ ...ticketForm, contact: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Priority</label>
                <select
                  value={ticketForm.priority}
                  onChange={(e) => setTicketForm({ ...ticketForm, priority: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
                >
                  <option value="Normal">Normal</option>
                  <option value="Urgent">Urgent</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subject *</label>
                <input
                  type="text"
                  required
                  value={ticketForm.subject}
                  onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                  placeholder="e.g. Laptop not charging / Order inquiry"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Description *</label>
                <textarea
                  rows={4}
                  required
                  value={ticketForm.details}
                  onChange={(e) => setTicketForm({ ...ticketForm, details: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#0B4DA2] hover:bg-[#083a7c] text-white font-extrabold text-sm px-6 py-3 rounded-lg transition"
                >
                  Create Ticket
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Live Chat */}
        {activeTab === 'chat' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold">TT UNIK Live Desk Chat</h2>
                <p className="text-xs text-slate-300">Direct desk help • Or call 015 619 0072 / 061 486 5651</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> Online
              </span>
            </div>

            <div className="p-6 space-y-3 max-h-96 overflow-y-auto bg-slate-50">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-md rounded-2xl px-4 py-2.5 text-xs sm:text-sm ${
                      m.from === 'user'
                        ? 'bg-[#0B4DA2] text-white'
                        : 'bg-white border border-slate-200 text-slate-800'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleChatSend} className="p-4 bg-white border-t border-slate-200 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type your message here..."
                className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-[#0B4DA2] hover:bg-[#083a7c] text-white font-bold text-sm px-5 py-2.5 rounded-lg transition"
              >
                <Send className="w-4 h-4" />
                <span>Send</span>
              </button>
            </form>
          </div>
        )}

        {/* Book Appointment */}
        {activeTab === 'appointment' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
            <h2 className="text-xl font-black text-slate-900">Book an Appointment</h2>
            <p className="text-sm text-slate-600 mt-1">
              Schedule a consultation, drop-off, or site visit.
            </p>

            {apptBooked && (
              <div className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  Appointment <strong>{apptBooked}</strong> scheduled!
                </span>
              </div>
            )}

            <form onSubmit={handleApptSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={apptForm.name}
                  onChange={(e) => setApptForm({ ...apptForm, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  value={apptForm.contact}
                  onChange={(e) => setApptForm({ ...apptForm, contact: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Department / Service</label>
                <select
                  value={apptForm.serviceArea}
                  onChange={(e) => setApptForm({ ...apptForm, serviceArea: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
                >
                  <option value="Computer Repairs">Computer Repairs</option>
                  <option value="Website Development">Website Development</option>
                  <option value="Networking & Cabling">Networking & Cabling</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Tirelo Capital Credit Consultation">Tirelo Capital Credit Consultation</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Date *</label>
                <input
                  type="date"
                  required
                  value={apptForm.date}
                  onChange={(e) => setApptForm({ ...apptForm, date: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Time Slot</label>
                <select
                  value={apptForm.timeSlot}
                  onChange={(e) => setApptForm({ ...apptForm, timeSlot: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
                >
                  <option value="08:30 - 10:30">08:30 - 10:30</option>
                  <option value="10:30 - 12:30">10:30 - 12:30</option>
                  <option value="13:00 - 15:00">13:00 - 15:00</option>
                  <option value="15:00 - 16:30">15:00 - 16:30</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Notes</label>
                <input
                  type="text"
                  value={apptForm.notes}
                  onChange={(e) => setApptForm({ ...apptForm, notes: e.target.value })}
                  placeholder="Optional details"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#0B4DA2] hover:bg-[#083a7c] text-white font-extrabold text-sm px-6 py-3 rounded-lg transition"
                >
                  Confirm Appointment
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}