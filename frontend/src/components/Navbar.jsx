import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart, User, ShieldCheck, Landmark, LogOut,
  Search, Phone, MapPin, Wrench, Code, Network, Headphones,
  Mail, Store, ChevronDown, Ticket, MessageSquare, Calendar
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatZAR } from '../api/client';

const DEFAULT_CUSTOMER_EMAILS = [
  'naledi@example.co.za',
  'customer@example.co.za',
  'customer@ttunik.co.za',
  'customer@tirelocapital.co.za',
  'demo.customer@ttunik.co.za'
];

const NAV_MENUS = [
  {
    key: 'computer-repairs',
    label: 'Computer Repairs',
    icon: Wrench,
    to: '/services/computer-repairs',
    items: [
      { label: 'Hardware Repairs', sub: 'hardware-repairs' },
      { label: 'Computer Software', sub: 'computer-software' },
      { label: 'Applications', sub: 'applications' },
      { label: 'Screen Replacement', sub: 'screen-replacement' },
      { label: 'PC Upgrade', sub: 'pc-upgrade' },
    ],
  },
  {
    key: 'website-development',
    label: 'Website Development',
    icon: Code,
    to: '/services/website-development',
    items: [
      { label: 'Web Applications', sub: 'web-applications' },
      { label: 'Business Website', sub: 'business-website' },
      { label: 'Personal Website', sub: 'personal-website' },
      { label: 'Ecommerce Website', sub: 'ecommerce-website' },
    ],
  },
  {
    key: 'networking-cabling',
    label: 'Networking & Cabling',
    icon: Network,
    to: '/services/networking-cabling',
    items: [
      { label: 'Network Design', sub: 'network-design' },
      { label: 'Network Cabling', sub: 'network-cabling' },
      { label: 'Fibre Installation', sub: 'fibre-installation' },
      { label: 'Inhouse Server Design', sub: 'inhouse-server-design' },
    ],
  },
  {
    key: 'technical-support',
    label: 'Technical Support',
    icon: Headphones,
    to: '/services/technical-support',
    items: [
      { label: 'Onsite Technical Support', sub: 'onsite-technical-support' },
      { label: 'Service Level Agreement', sub: 'service-level-agreement' },
      { label: 'Remote Support', sub: 'remote-support' },
      { label: 'Web Hosting', sub: 'web-hosting' },
      { label: 'Cyber Security', sub: 'cyber-security' },
    ],
  },
];

const CONTACT_ITEMS = [
  { label: 'Open a Ticket', to: '/support?tab=ticket', icon: Ticket },
  { label: 'Live Chat', to: '/support?tab=chat', icon: MessageSquare },
  { label: 'Book Appointment', to: '/support?tab=appointment', icon: Calendar },
];

export function getDisplayFirstName(user) {
  if (!user) return 'Customer';
  const email = (user.email || '').toLowerCase().trim();
  const isDefaultCustomer =
    DEFAULT_CUSTOMER_EMAILS.includes(email) ||
    (user.organization === 'CUSTOMER' &&
      (user.first_name || '').trim().toLowerCase() === 'naledi');

  if (isDefaultCustomer) {
    return 'Customer';
  }
  return user.first_name?.trim() || 'Customer';
}

function TtUnikBrandMark() {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="relative w-12 h-11 shrink-0 flex items-center justify-center">
        <span className="absolute top-0.5 left-1 w-2.5 h-2.5 rounded-full bg-red-500" />
        <span className="absolute top-0 right-1 w-3 h-3 rounded-full bg-blue-600" />
        <span className="absolute bottom-0.5 left-0.5 w-2.5 h-2.5 rounded-full bg-emerald-600" />
        <div className="relative z-10 w-9 h-9 rounded-full bg-gradient-to-br from-red-500 via-red-600 to-red-900 flex items-center justify-center shadow-sm">
          <span className="text-white font-black text-xs inline-flex items-center gap-1.5">
            <span>T</span>
            <span>T</span>
          </span>
        </div>
      </div>

      <div className="leading-none pr-1">
        <div className="flex items-baseline gap-1.5">
          <span className="font-extrabold text-sm tracking-tight text-white">
            UNIK IT SOLUTIONS
          </span>
        </div>
        <span className="text-[10px] text-slate-300 italic font-medium block mt-0.5">
          Innovation. Creativity. Quality. Always
        </span>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems, totalCount, subtotal } = useCart();
  const [navSearch, setNavSearch] = useState('');
  const [logoError, setLogoError] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const navRef = useRef(null);
  const navigate = useNavigate();

  const cartBadgeCount = totalItems ?? totalCount ?? 0;

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      setNavSearch('');
      setOpenMenu(null);
      navigate('/login');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setOpenMenu(null);
    navigate(navSearch.trim() ? `/?search=${encodeURIComponent(navSearch.trim())}` : '/');
  };

  const goTo = (path) => {
    setOpenMenu(null);
    navigate(path);
  };

  return (
    <header ref={navRef} className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Top Corporate & Tirelo Capital Bar */}
      <div className="bg-slate-100 border-b border-slate-200 text-slate-600 text-[11px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#0B4DA2]" />
              Tirelo Business Park, Mabulela Atok (HQ)
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-[#0B4DA2]" />
              Tel: 015 619 0072 | 061 486 5651
            </span>
          </div>

          <div className="flex items-center gap-3 font-medium">
            <Link to="/?credit=1" className="text-[#0B4DA2] hover:underline font-semibold">
              Tirelo Capital Credit Financing Available
            </Link>
            <span className="text-slate-300">|</span>
            <Link to="/login" className="hover:text-[#0B4DA2]">
              Staff & Credit Officer Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Brand, Search & Cart Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Identity */}
        <Link
          to="/"
          onClick={() => setOpenMenu(null)}
          className="flex items-center shrink-0 rounded-xl bg-gradient-to-r from-[#0b1320] via-[#111b2e] to-[#0B4DA2] px-4 py-2 shadow-sm"
        >
          {!logoError ? (
            <img
              src="/TTwebbrand.png"
              alt="TT UNIK IT SOLUTIONS — Innovation. Creativity. Quality. Always"
              className="h-11 w-auto max-w-[230px] object-contain"
              onError={() => setLogoError(true)}
            />
          ) : (
            <TtUnikBrandMark />
          )}
        </Link>

        {/* Center Search + Advanced Search */}
        <form onSubmit={handleSearchSubmit} className="flex-1 max-w-xl flex items-center gap-2 min-w-[220px]">
          <div className="relative flex-1">
            <input
              type="text"
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              placeholder="Search laptops, desktops, printers, smartphones, SKU..."
              className="w-full pl-4 pr-10 py-2 text-sm border-2 border-[#1D63B8] rounded-l-lg focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-0 top-0 bottom-0 px-3.5 bg-[#1D63B8] hover:bg-[#0B4DA2] text-white rounded-r-md transition"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
          <Link
            to="/?advanced=1"
            onClick={() => setOpenMenu(null)}
            className="hidden sm:inline-block text-xs font-semibold text-[#0B4DA2] hover:underline whitespace-nowrap shrink-0"
          >
            Advanced Search
          </Link>
        </form>

        {/* Right Account & Cart Summary */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/cart"
            onClick={() => setOpenMenu(null)}
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-slate-200 hover:border-[#1D63B8] bg-slate-50 transition"
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5 text-[#0B4DA2]" />
              <span className="absolute -top-2 -right-2 bg-[#0B4DA2] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartBadgeCount}
              </span>
            </div>
            <div className="hidden sm:block text-left leading-tight">
              <span className="text-[10px] text-slate-500 block">My Cart</span>
              <span className="text-xs font-extrabold text-slate-900">{formatZAR(subtotal)}</span>
            </div>
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to={
                  user.organization === 'TIRELO_CAPITAL'
                    ? '/tirelo-portal'
                    : user.organization === 'TT_UNIK'
                    ? '/admin'
                    : '/dashboard'
                }
                onClick={() => setOpenMenu(null)}
                className="flex items-center gap-2 bg-[#0B4DA2] hover:bg-[#083a7c] text-white px-3.5 py-2 rounded-lg text-xs font-bold transition"
              >
                <User className="w-4 h-4" />
                <span>{getDisplayFirstName(user)}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Logout"
                className="p-2 rounded-lg border border-slate-200 hover:bg-rose-50 hover:text-rose-600 text-slate-600 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setOpenMenu(null)}
              className="bg-[#0B4DA2] hover:bg-[#083a7c] text-white font-bold text-xs px-4 py-2.5 rounded-lg transition"
            >
              Login / Register
            </Link>
          )}
        </div>
      </div>

      {/* Royal Blue Primary Navigation Bar */}
      <nav className="bg-[#0B4DA2] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-y-1 text-xs font-semibold">
          <div className="flex flex-wrap items-center">
            <Link
              to="/"
              onClick={() => setOpenMenu(null)}
              className="flex items-center gap-1.5 px-3 py-2.5 bg-[#083a7c] hover:bg-[#062d61] whitespace-nowrap"
            >
              <Store className="w-3.5 h-3.5" /> Online Shop
            </Link>
            <Link
              to="/?credit=1"
              onClick={() => setOpenMenu(null)}
              className="flex items-center gap-1.5 px-3 py-2.5 hover:bg-[#1D63B8] whitespace-nowrap text-amber-300 font-bold"
            >
              <Landmark className="w-3.5 h-3.5" /> Buy on Credit (Tirelo Capital)
            </Link>

            {NAV_MENUS.map((menu) => {
              const Icon = menu.icon;
              const isOpen = openMenu === menu.key;
              return (
                <div
                  key={menu.key}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(menu.key)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => goTo(menu.to)}
                      className={`flex items-center gap-1.5 pl-3 pr-1.5 py-2.5 hover:bg-[#1D63B8] whitespace-nowrap transition ${
                        isOpen ? 'bg-[#1D63B8]' : ''
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{menu.label}</span>
                    </button>
                    <button
                      type="button"
                      aria-label={`${menu.label} menu`}
                      onClick={() => setOpenMenu(isOpen ? null : menu.key)}
                      className={`pr-2.5 pl-0.5 py-2.5 hover:bg-[#1D63B8] transition ${
                        isOpen ? 'bg-[#1D63B8]' : ''
                      }`}
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="absolute left-0 top-full z-50 min-w-[230px] rounded-b-lg bg-[#0d1829] text-white shadow-xl border border-slate-700/80 py-1.5">
                      {menu.items.map((item) => (
                        <button
                          key={item.sub}
                          type="button"
                          onClick={() => goTo(`${menu.to}?sub=${item.sub}`)}
                          className="w-full text-left px-4 py-2.5 text-xs text-slate-100 hover:bg-[#1D63B8] hover:text-white flex items-center justify-between transition"
                        >
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Contacts Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('contacts')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => goTo('/support?tab=ticket')}
                  className={`flex items-center gap-1.5 pl-3 pr-1.5 py-2.5 hover:bg-[#1D63B8] whitespace-nowrap transition ${
                    openMenu === 'contacts' ? 'bg-[#1D63B8]' : ''
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contacts</span>
                </button>
                <button
                  type="button"
                  aria-label="Contacts menu"
                  onClick={() => setOpenMenu(openMenu === 'contacts' ? null : 'contacts')}
                  className={`pr-2.5 pl-0.5 py-2.5 hover:bg-[#1D63B8] transition ${
                    openMenu === 'contacts' ? 'bg-[#1D63B8]' : ''
                  }`}
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {openMenu === 'contacts' && (
                <div className="absolute right-0 top-full z-50 min-w-[220px] rounded-b-lg bg-[#0d1829] text-white shadow-xl border border-slate-700/80 py-1.5">
                  {CONTACT_ITEMS.map((c) => {
                    const CIcon = c.icon;
                    return (
                      <button
                        key={c.to}
                        type="button"
                        onClick={() => goTo(c.to)}
                        className="w-full text-left px-4 py-2.5 text-xs text-slate-100 hover:bg-[#1D63B8] hover:text-white flex items-center gap-2 transition"
                      >
                        <CIcon className="w-3.5 h-3.5 text-amber-300" />
                        <span>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Role-Specific Quick Portal Link */}
          <div className="flex items-center">
            {user?.organization === 'CUSTOMER' && (
              <Link
                to="/dashboard"
                onClick={() => setOpenMenu(null)}
                className="px-3 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold whitespace-nowrap"
              >
                My Orders & Credit Account
              </Link>
            )}
            {user?.organization === 'TT_UNIK' && (
              <Link
                to="/admin"
                onClick={() => setOpenMenu(null)}
                className="flex items-center gap-1.5 px-3 py-2.5 bg-amber-500 text-slate-950 font-extrabold whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" /> TT UNIK Admin Panel
              </Link>
            )}
            {user?.organization === 'TIRELO_CAPITAL' && (
              <Link
                to="/tirelo-portal"
                onClick={() => setOpenMenu(null)}
                className="flex items-center gap-1.5 px-3 py-2.5 bg-sky-400 text-slate-950 font-extrabold whitespace-nowrap"
              >
                <Landmark className="w-4 h-4" /> Tirelo Capital Portal
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}