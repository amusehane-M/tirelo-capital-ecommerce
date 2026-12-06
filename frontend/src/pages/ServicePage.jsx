import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  Wrench, Code, Network, Headphones, Phone, Calendar,
  CheckCircle2, ArrowRight, Sparkles, Shield
} from 'lucide-react';

const SERVICE_CATALOG = {
  'computer-repairs': {
    title: 'Computer Repairs & Upgrades',
    tagline: 'Fast diagnostics, genuine parts, and reliable turnaround at Tirelo Business Park.',
    heroGradient: 'from-[#0b1320] via-[#0B4DA2] to-[#1D63B8]',
    icon: Wrench,
    bannerImage:
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1200&q=80',
    subServices: [
      {
        slug: 'hardware-repairs',
        title: 'Hardware Repairs',
        badge: 'Diagnostic & Repair',
        eta: '24–48 hrs',
        priceHint: 'From R450',
        description: 'Motherboard diagnostics, DC charging jacks, keyboards, cooling fans, and power supply faults.',
        image: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'computer-software',
        title: 'Computer Software',
        badge: 'OS & Tune-up',
        eta: 'Same Day',
        priceHint: 'From R350',
        description: 'Windows/Linux installation, driver recovery, virus/malware removal, and system optimization.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'applications',
        title: 'Applications',
        badge: 'Setup & Licensing',
        eta: 'Same Day',
        priceHint: 'From R300',
        description: 'Office suites, accounting/business tools, email clients, and productivity software configuration.',
        image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'screen-replacement',
        title: 'Screen Replacement',
        badge: 'LCD / LED / Touch',
        eta: '24 hrs',
        priceHint: 'From R1 250',
        description: 'Cracked, flickering, or dead laptop displays replaced with crisp panels and full hinge checks.',
        image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'pc-upgrade',
        title: 'PC Upgrade',
        badge: 'SSD & RAM Boost',
        eta: 'Same Day',
        priceHint: 'From R650',
        description: 'NVMe/SATA SSD upgrades, RAM expansion, and thermal paste service to revive slow machines.',
        image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  'website-development': {
    title: 'Website & Web App Development',
    tagline: 'Modern, responsive websites and custom platforms built for South African businesses.',
    heroGradient: 'from-[#09182e] via-[#0B4DA2] to-sky-700',
    icon: Code,
    bannerImage:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80',
    subServices: [
      {
        slug: 'web-applications',
        title: 'Web Applications',
        badge: 'Custom Systems',
        eta: '2–6 Weeks',
        priceHint: 'Custom Quote',
        description: 'Tailored dashboards, portals, workflow tools, and database-driven web applications.',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'business-website',
        title: 'Business Website',
        badge: 'Corporate Presence',
        eta: '1–2 Weeks',
        priceHint: 'From R3 500',
        description: 'Credible company profiles, service showcases, inquiry forms, and SEO-ready pages.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'personal-website',
        title: 'Personal Website',
        badge: 'Portfolio & Brand',
        eta: '5–7 Days',
        priceHint: 'From R1 800',
        description: 'Clean portfolios, resumes, creators’ hubs, and personal brand sites on any screen.',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'ecommerce-website',
        title: 'Ecommerce Website',
        badge: 'Online Storefront',
        eta: '2–4 Weeks',
        priceHint: 'From R5 500',
        description: 'Product catalogs, cart & checkout flows, order tracking, and financing-ready experiences.',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  'networking-cabling': {
    title: 'Networking, Cabling & Infrastructure',
    tagline: 'Structured cabling, high-speed connectivity, and dependable office server rooms.',
    heroGradient: 'from-[#0b1320] via-[#133b73] to-[#0B4DA2]',
    icon: Network,
    bannerImage:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    subServices: [
      {
        slug: 'network-design',
        title: 'Network Design',
        badge: 'Architecture & Wi-Fi',
        eta: 'Site Survey + Plan',
        priceHint: 'Quote on Survey',
        description: 'LAN/VLAN topology, wireless access point coverage planning, and firewall segmentation.',
        image: 'https://images.unsplash.com/photo-1544197150-b99a545bb260?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'network-cabling',
        title: 'Network Cabling',
        badge: 'Cat6 / Structured',
        eta: '1–3 Days',
        priceHint: 'Per Drop / Quote',
        description: 'Neat wall/ceiling drops, patch panels, rack termination, and cable testing/labeling.',
        image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'fibre-installation',
        title: 'Fibre Installation',
        badge: 'High-Speed Link',
        eta: 'Scheduled',
        priceHint: 'Custom Quote',
        description: 'Fibre termination, splicing coordination, ONT/router handoff, and throughput testing.',
        image: 'https://images.unsplash.com/photo-1606904825846-4da291b22b9d?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'inhouse-server-design',
        title: 'Inhouse Server Design',
        badge: 'Local Cloud & Backup',
        eta: '1–2 Weeks',
        priceHint: 'Custom Quote',
        description: 'File servers, shared storage, UPS power protection, and automated local backup setups.',
        image: 'https://images.unsplash.com/photo-1551703447-62631726ba54?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  'technical-support': {
    title: 'Technical Support & Managed IT',
    tagline: 'Proactive helpdesk, SLAs, hosting, and security to keep your team moving.',
    heroGradient: 'from-[#09182e] via-[#0B4DA2] to-indigo-800',
    icon: Headphones,
    bannerImage:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    subServices: [
      {
        slug: 'onsite-technical-support',
        title: 'Onsite Technical Support',
        badge: 'Field Technicians',
        eta: 'Scheduled / Urgent',
        priceHint: 'From R550',
        description: 'Hands-on troubleshooting at your home, office, or site across Limpopo & surrounding areas.',
        image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'service-level-agreement',
        title: 'Service Level Agreement',
        badge: 'Monthly SLA',
        eta: 'Priority Response',
        priceHint: 'Monthly Retainer',
        description: 'Predictable monthly maintenance, priority ticket response, and health monitoring.',
        image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'remote-support',
        title: 'Remote Support',
        badge: 'Fast Desk Help',
        eta: 'Under 1 Hour',
        priceHint: 'From R250',
        description: 'Quick remote diagnostics, printer/email fixes, and software assistance without travel delay.',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'web-hosting',
        title: 'Web Hosting',
        badge: 'Domains & Mail',
        eta: 'Same Day Setup',
        priceHint: 'Monthly / Annual',
        description: 'Reliable domain registration, business email mailboxes, SSL certificates, and backups.',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
      },
      {
        slug: 'cyber-security',
        title: 'Cyber Security',
        badge: 'Protection & Audits',
        eta: '1–5 Days',
        priceHint: 'Custom Quote',
        description: 'Endpoint protection, firewall hardening, phishing awareness, and access reviews.',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
};

export default function ServicePage() {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const service = SERVICE_CATALOG[category] || SERVICE_CATALOG['computer-repairs'];
  const HeroIcon = service.icon;

  const initialSub =
    searchParams.get('sub') || service.subServices[0]?.slug || '';

  const [selectedSub, setSelectedSub] = useState(initialSub);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    preferredDate: '',
    notes: '',
  });
  const [submittedRef, setSubmittedRef] = useState(null);

  useEffect(() => {
    const paramSub = searchParams.get('sub');
    const valid = service.subServices.some((s) => s.slug === paramSub);
    setSelectedSub(valid ? paramSub : service.subServices[0]?.slug || '');
    setSubmittedRef(null);
  }, [category, searchParams, service]);

  const handleSelectSub = (slug) => {
    setSelectedSub(slug);
    setSearchParams({ sub: slug }, { replace: true });
    setSubmittedRef(null);
    const el = document.getElementById('booking-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = `TTU-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const activeSubObj =
    service.subServices.find((s) => s.slug === selectedSub) || service.subServices[0];

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Hero Banner */}
      <section className={`relative bg-gradient-to-r ${service.heroGradient} text-white overflow-hidden`}>
        <img
          src={service.bannerImage}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-amber-300 text-xs font-bold mb-4">
              <HeroIcon className="w-4 h-4" />
              <span>TT UNIK IT SOLUTIONS</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">{service.title}</h1>
            <p className="mt-3 text-slate-100 text-sm sm:text-base">{service.tagline}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#booking-form"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm px-5 py-3 rounded-lg transition"
              >
                <Calendar className="w-4 h-4" />
                Book Service Now
              </a>
              <a
                href="tel:0156190072"
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm px-4 py-3 rounded-lg transition"
              >
                <Phone className="w-4 h-4" />
                Call 015 619 0072
              </a>
              <Link
                to="/support?tab=appointment"
                className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm px-4 py-3 rounded-lg transition"
              >
                Schedule Appointment
              </Link>
            </div>
          </div>

          <div className="bg-slate-950/60 backdrop-blur border border-white/15 rounded-2xl p-5 max-w-sm w-full">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Selected Service Ticket
            </div>
            <p className="mt-2 text-lg font-extrabold">{activeSubObj?.title}</p>
            <p className="mt-1 text-xs text-slate-300">{activeSubObj?.description}</p>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-slate-300">Turnaround: <strong className="text-white">{activeSubObj?.eta}</strong></span>
              <span className="text-amber-300 font-bold">{activeSubObj?.priceHint}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Sub-Service Cards ("Tickets" you can press) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Choose a Service Option</h2>
            <p className="text-sm text-slate-600 mt-1">
              Click any card below to select it on your booking form or jump straight to scheduling.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Shield className="w-4 h-4 text-[#0B4DA2]" />
            <span>Tirelo Business Park, Mabulela Atok</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.subServices.map((item) => {
            const isSelected = item.slug === selectedSub;
            return (
              <div
                key={item.slug}
                onClick={() => handleSelectSub(item.slug)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleSelectSub(item.slug);
                }}
                className={`group cursor-pointer rounded-2xl bg-white border-2 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col ${
                  isSelected ? 'border-[#0B4DA2] ring-2 ring-[#0B4DA2]/20' : 'border-slate-200'
                }`}
              >
                <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-slate-950/80 text-white text-[11px] font-bold px-2.5 py-1 rounded-md">
                    {item.badge}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                      <span className="text-xs font-bold text-[#0B4DA2] whitespace-nowrap">
                        {item.priceHint}
                      </span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-500">ETA: {item.eta}</span>
                    <span className="inline-flex items-center gap-1 text-[#0B4DA2]">
                      {isSelected ? 'Selected — Book Below' : 'Book This'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Booking / Quote Form */}
      <section id="booking-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Book {activeSubObj?.title || service.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Fill in your details below or call <strong className="text-slate-900">015 619 0072</strong> /{' '}
            <strong className="text-slate-900">061 486 5651</strong> to arrange drop-off, site visit, or a quote.
          </p>

          {submittedRef && (
            <div className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm">
                <p className="font-extrabold">Booking Request Logged — Ref: {submittedRef}</p>
                <p className="mt-0.5">
                  Service: <strong>{service.title}</strong> ({activeSubObj?.title}). Our team will reach out shortly.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Service Type</label>
              <select
                value={selectedSub}
                onChange={(e) => handleSelectSub(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-[#0B4DA2] focus:outline-none"
              >
                {service.subServices.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title} ({s.priceHint})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Date</label>
              <input
                type="date"
                value={formData.preferredDate}
                onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone / WhatsApp *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="061 486 5651"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@example.co.za"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Device Model, Issue Details or Project Requirements *
              </label>
              <textarea
                rows={4}
                required
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Tell us what needs fixing, building, installing, or quoting..."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                <a href="tel:0156190072" className="font-bold text-[#0B4DA2] hover:underline">
                  Call: 015 619 0072
                </a>
                <a href="tel:0614865651" className="font-bold text-[#0B4DA2] hover:underline">
                  Mobile: 061 486 5651
                </a>
              </div>
              <button
                type="submit"
                className="bg-[#0B4DA2] hover:bg-[#083a7c] text-white font-extrabold text-sm px-6 py-3 rounded-lg transition"
              >
                Submit Booking / Quote Request
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}