import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Check,
  ExternalLink,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Sparkles,
  Ticket,
  Trash2,
  Users,
} from 'lucide-react';
import { useFashion } from '../context/FashionContext';

const ADMIN_ID_KEY = 'fw2026_admin_id';
const ADMIN_PASS_KEY = 'fw2026_admin_pass';
const ADMIN_AUTH_KEY = 'fw2026_admin_unlocked';
const DEFAULT_ADMIN_ID = 'priyanshu';
const DEFAULT_PASS = '@priyanshu123';

const TABS = [
  { id: 'event', label: 'Event & Copy', icon: LayoutDashboard },
  { id: 'designers', label: 'Designers', icon: Users },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'tickets', label: 'Ticket Tiers', icon: Ticket },
  { id: 'bookings', label: 'Bookings & Inbox', icon: Inbox },
];

const inputCls =
  'w-full border border-white/15 bg-[#080808] px-3.5 py-2.5 text-sm text-[#F3F1ED] outline-none transition focus:border-[#D5BEA4]';
const labelCls =
  'mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#929292]';

export default function AdminPage() {
  const {
    eventInfo,
    updateEventInfo,
    designers,
    setDesigners,
    scheduleDays,
    setScheduleDays,
    galleryItems,
    setGalleryItems,
    ticketTiers,
    setTicketTiers,
    bookings,
    updateBookingStatus,
    deleteBooking,
    inquiries,
    deleteInquiry,
    resetToDefaults,
  } = useFashion();

  const [activeTab, setActiveTab] = useState('event');
  const [toast, setToast] = useState('');

  /* ---- Auth Gate State ---- */
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true'
  );
  const [adminIdInput, setAdminIdInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState('');
  const [newAdminId, setNewAdminId] = useState('');
  const [newAdminPass, setNewAdminPass] = useState('');

  const getStoredAdminId = () =>
    localStorage.getItem(ADMIN_ID_KEY) || DEFAULT_ADMIN_ID;

  const getStoredPassword = () =>
    localStorage.getItem(ADMIN_PASS_KEY) || DEFAULT_PASS;

  const handleUnlock = (e) => {
    e.preventDefault();
    if (
      adminIdInput.trim() === getStoredAdminId() &&
      passwordInput === getStoredPassword()
    ) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      setUnlocked(true);
      setAdminIdInput('');
      setPasswordInput('');
      setAuthError('');
    } else {
      setAuthError('Invalid Admin ID or Password. Please try again.');
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
    setUnlocked(false);
  };

  const handleChangeCredentials = (e) => {
    e.preventDefault();
    if (newAdminId.trim().length >= 3) {
      localStorage.setItem(ADMIN_ID_KEY, newAdminId.trim());
    }
    if (newAdminPass.trim().length >= 4) {
      localStorage.setItem(ADMIN_PASS_KEY, newAdminPass.trim());
    }
    if (newAdminId.trim().length >= 3 || newAdminPass.trim().length >= 4) {
      setNewAdminId('');
      setNewAdminPass('');
      notify('Admin credentials updated');
    }
  };

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  /* ---- Designer Helpers ---- */
  const [newDesigner, setNewDesigner] = useState({
    name: '',
    specialty: 'Couture',
    collection: '',
    showTime: 'APR 12 · 20:00 IST',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
    bio: '',
  });

  const handleAddDesigner = (e) => {
    e.preventDefault();
    if (!newDesigner.name.trim() || !newDesigner.collection.trim()) return;
    setDesigners([
      ...designers,
      { ...newDesigner, id: `designer-${Date.now()}` },
    ]);
    setNewDesigner({
      name: '',
      specialty: 'Couture',
      collection: '',
      showTime: 'APR 12 · 20:00 IST',
      image:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
      bio: '',
    });
    notify('Designer added');
  };

  const updateDesignerField = (id, field, value) => {
    setDesigners(
      designers.map((d) => (d.id === id ? { ...d, [field]: value } : d))
    );
  };

  /* ---- Schedule Helpers ---- */
  const updateDayField = (dayIdx, field, value) => {
    setScheduleDays(
      scheduleDays.map((day, idx) =>
        idx === dayIdx ? { ...day, [field]: value } : day
      )
    );
  };

  const updateScheduleEvent = (dayIdx, evIdx, field, value) => {
    setScheduleDays(
      scheduleDays.map((day, dIdx) =>
        dIdx === dayIdx
          ? {
              ...day,
              events: day.events.map((ev, eIdx) =>
                eIdx === evIdx ? { ...ev, [field]: value } : ev
              ),
            }
          : day
      )
    );
  };

  const addScheduleEvent = (dayIdx) => {
    setScheduleDays(
      scheduleDays.map((day, idx) =>
        idx === dayIdx
          ? {
              ...day,
              events: [
                ...day.events,
                {
                  time: '18:30',
                  name: 'New Runway Showcase',
                  venue: 'Main Arena',
                  detail: 'Collection details and guest arrival.',
                },
              ],
            }
          : day
      )
    );
    notify('Event slot added');
  };

  const deleteScheduleEvent = (dayIdx, evIdx) => {
    setScheduleDays(
      scheduleDays.map((day, idx) =>
        idx === dayIdx
          ? { ...day, events: day.events.filter((_, i) => i !== evIdx) }
          : day
      )
    );
    notify('Event removed');
  };

  /* ---- Gallery Helpers ---- */
  const [newPhoto, setNewPhoto] = useState({
    title: '',
    category: 'Runway',
    image: '',
    span: 'normal',
  });

  const handleAddPhoto = (e) => {
    e.preventDefault();
    if (!newPhoto.title.trim() || !newPhoto.image.trim()) return;
    setGalleryItems([
      { ...newPhoto, id: Date.now() },
      ...galleryItems,
    ]);
    setNewPhoto({ title: '', category: 'Runway', image: '', span: 'normal' });
    notify('Photo added to gallery');
  };

  /* ---- Ticket Helpers ---- */
  const updateTierField = (id, field, value) => {
    setTicketTiers(
      ticketTiers.map((t) => (t.id === id ? { ...t, [field]: value } : t))
    );
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080808] px-6 pt-20 text-[#F3F1ED]">
        <div className="w-full max-w-md border border-white/15 bg-[#11100F] p-8 sm:p-10">
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#D5BEA4]">
            <Lock className="h-3.5 w-3.5" />
            <span>Restricted Access</span>
          </div>
          <h1 className="mt-3 font-serif text-3xl font-light uppercase tracking-[0.03em] text-[#EAD8C3]">
            Admin Panel
          </h1>
          <p className="mt-2 text-xs font-light leading-relaxed text-[#929292]">
            Enter your Admin ID and Password to manage content, designers,
            schedule, and ticket bookings.
          </p>

          <form onSubmit={handleUnlock} className="mt-7 space-y-4">
            <div>
              <label className={labelCls}>Admin ID</label>
              <input
                type="text"
                value={adminIdInput}
                onChange={(e) => {
                  setAdminIdInput(e.target.value);
                  setAuthError('');
                }}
                placeholder="Enter admin ID"
                autoFocus
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setAuthError('');
                  }}
                  placeholder="Enter admin password"
                  className={`${inputCls} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#929292] transition hover:text-[#D5BEA4]"
                >
                  {showPass ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {authError && <p className="text-xs text-[#e3a08d]">{authError}</p>}

            <button
              type="submit"
              className="editorial-pill-filled w-full rounded-full py-3.5 text-[11px] font-semibold tracking-[0.18em]"
            >
              UNLOCK ADMIN PANEL
            </button>
          </form>

          <div className="mt-6 border-t border-white/10 pt-4 text-center">
            <Link
              to="/"
              className="text-[11px] tracking-[0.16em] text-[#929292] transition hover:text-[#D5BEA4]"
            >
              ← RETURN TO WEBSITE
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] pb-20 pt-28 text-[#F3F1ED]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Top Bar */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#D5BEA4]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>CMS &amp; Event Control</span>
            </div>
            <h1 className="mt-3 font-serif text-4xl font-light uppercase tracking-[0.03em] text-[#EAD8C3] sm:text-5xl">
              Admin Panel
            </h1>
            <p className="mt-2 text-sm font-light text-[#929292]">
              Changes save automatically and reflect live across all pages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {toast && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5BEA4]/40 bg-[#D5BEA4]/10 px-4 py-2 text-xs text-[#D5BEA4]">
                <Check className="h-3.5 w-3.5" />
                {toast}
              </span>
            )}
            <Link
              to="/"
              className="editorial-pill-filled inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em]"
            >
              VIEW LIVE SITE
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={() => {
                resetToDefaults();
                notify('Restored default campaign data');
              }}
              className="editorial-pill-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              RESET DEFAULTS
            </button>
            <button
              onClick={handleLock}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#F3F1ED]/80 transition hover:border-[#D5BEA4] hover:text-[#D5BEA4]"
            >
              <LogOut className="h-3.5 w-3.5" />
              LOCK
            </button>
          </div>
        </div>

        {/* Layout */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-3 lg:flex-col lg:pb-0">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center justify-between gap-3 border px-4 py-3.5 text-left text-xs font-medium uppercase tracking-[0.16em] transition ${
                    isActive
                      ? 'border-[#D5BEA4] bg-[#D5BEA4]/10 text-[#D5BEA4]'
                      : 'border-white/10 bg-[#11100F] text-[#F3F1ED]/75 hover:border-white/25 hover:text-[#F3F1ED]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </span>
                  {tab.id === 'bookings' && bookings.length + inquiries.length > 0 && (
                    <span className="rounded-full bg-[#D5BEA4] px-2 py-0.5 text-[10px] font-semibold text-[#080808]">
                      {bookings.length + inquiries.length}
                    </span>
                  )}
                </button>
              );
            })}
          </aside>

          {/* Main Editor Area */}
          <div className="lg:col-span-9">
            {/* TAB 1: EVENT & COPY */}
            {activeTab === 'event' && (
              <div className="space-y-8 border border-white/10 bg-[#11100F] p-6 sm:p-8">
                <div>
                  <h2 className="font-serif text-2xl font-light text-[#EAD8C3]">
                    Brand &amp; Hero Settings
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelCls}>Brand Line 1</label>
                      <input
                        className={inputCls}
                        value={eventInfo.brandTop}
                        onChange={(e) => updateEventInfo({ brandTop: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Brand Line 2</label>
                      <input
                        className={inputCls}
                        value={eventInfo.brandBottom}
                        onChange={(e) => updateEventInfo({ brandBottom: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Hero Headline Line 1</label>
                      <input
                        className={inputCls}
                        value={eventInfo.heroLine1}
                        onChange={(e) => updateEventInfo({ heroLine1: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Hero Headline Line 2 (Italic)</label>
                      <input
                        className={inputCls}
                        value={eventInfo.heroLine2}
                        onChange={(e) => updateEventInfo({ heroLine2: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Hero Headline Line 3</label>
                      <input
                        className={inputCls}
                        value={eventInfo.heroLine3}
                        onChange={(e) => updateEventInfo({ heroLine3: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Event Date</label>
                      <input
                        className={inputCls}
                        value={eventInfo.eventDate}
                        onChange={(e) => updateEventInfo({ eventDate: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Event Location</label>
                      <input
                        className={inputCls}
                        value={eventInfo.eventLocation}
                        onChange={(e) => updateEventInfo({ eventLocation: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Hero Background Image URL</label>
                      <input
                        className={inputCls}
                        value={eventInfo.heroImage}
                        onChange={(e) => updateEventInfo({ heroImage: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className={labelCls}>Hero Subtitle</label>
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={eventInfo.heroSubtitle}
                      onChange={(e) => updateEventInfo({ heroSubtitle: e.target.value })}
                    />
                  </div>
                </div>

                <div className="border-t border-white/10 pt-8">
                  <h2 className="font-serif text-2xl font-light text-[#EAD8C3]">
                    About &amp; Runway Copy
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelCls}>About Heading</label>
                      <input
                        className={inputCls}
                        value={eventInfo.aboutTitle}
                        onChange={(e) => updateEventInfo({ aboutTitle: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>About Image URL</label>
                      <input
                        className={inputCls}
                        value={eventInfo.aboutImage}
                        onChange={(e) => updateEventInfo({ aboutImage: e.target.value })}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelCls}>About Description</label>
                      <textarea
                        rows={3}
                        className={inputCls}
                        value={eventInfo.aboutDescription}
                        onChange={(e) =>
                          updateEventInfo({ aboutDescription: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Runway Heading</label>
                      <input
                        className={inputCls}
                        value={eventInfo.runwayTitle}
                        onChange={(e) => updateEventInfo({ runwayTitle: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Runway Image URL</label>
                      <input
                        className={inputCls}
                        value={eventInfo.runwayImage}
                        onChange={(e) => updateEventInfo({ runwayImage: e.target.value })}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelCls}>Runway Description</label>
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={eventInfo.runwayDescription}
                        onChange={(e) =>
                          updateEventInfo({ runwayDescription: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-8">
                  <h2 className="font-serif text-2xl font-light text-[#EAD8C3]">
                    Contact Details
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className={labelCls}>Email</label>
                      <input
                        className={inputCls}
                        value={eventInfo.contactEmail}
                        onChange={(e) => updateEventInfo({ contactEmail: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Phone</label>
                      <input
                        className={inputCls}
                        value={eventInfo.contactPhone}
                        onChange={(e) => updateEventInfo({ contactPhone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Address</label>
                      <input
                        className={inputCls}
                        value={eventInfo.contactAddress}
                        onChange={(e) => updateEventInfo({ contactAddress: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-8">
                  <h2 className="flex items-center gap-2 font-serif text-2xl font-light text-[#EAD8C3]">
                    <KeyRound className="h-5 w-5 text-[#D5BEA4]" />
                    Security &amp; Admin Credentials
                  </h2>
                  <form
                    onSubmit={handleChangeCredentials}
                    className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-end"
                  >
                    <div>
                      <label className={labelCls}>New Admin ID</label>
                      <input
                        type="text"
                        className={inputCls}
                        placeholder="Enter new ID"
                        value={newAdminId}
                        onChange={(e) => setNewAdminId(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>New Password</label>
                      <input
                        type="password"
                        className={inputCls}
                        placeholder="Enter new password"
                        value={newAdminPass}
                        onChange={(e) => setNewAdminPass(e.target.value)}
                      />
                    </div>
                    <button
                      type="submit"
                      className="editorial-pill-filled rounded-full px-6 py-3 text-[11px] font-semibold tracking-[0.16em]"
                    >
                      UPDATE CREDENTIALS
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* TAB 2: DESIGNERS */}
            {activeTab === 'designers' && (
              <div className="space-y-8">
                <form
                  onSubmit={handleAddDesigner}
                  className="border border-white/10 bg-[#11100F] p-6 sm:p-8"
                >
                  <h2 className="font-serif text-2xl font-light text-[#EAD8C3]">
                    Add New Designer
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelCls}>Designer / House Name</label>
                      <input
                        className={inputCls}
                        placeholder="Manish Malhotra"
                        value={newDesigner.name}
                        onChange={(e) =>
                          setNewDesigner({ ...newDesigner, name: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Collection Title</label>
                      <input
                        className={inputCls}
                        placeholder="Midnight Velvet"
                        value={newDesigner.collection}
                        onChange={(e) =>
                          setNewDesigner({ ...newDesigner, collection: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Specialty</label>
                      <select
                        className={inputCls}
                        value={newDesigner.specialty}
                        onChange={(e) =>
                          setNewDesigner({ ...newDesigner, specialty: e.target.value })
                        }
                      >
                        <option value="Couture">Couture</option>
                        <option value="Bridal">Bridal</option>
                        <option value="Heritage">Heritage</option>
                        <option value="Avant-Garde">Avant-Garde</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Show Time</label>
                      <input
                        className={inputCls}
                        value={newDesigner.showTime}
                        onChange={(e) =>
                          setNewDesigner({ ...newDesigner, showTime: e.target.value })
                        }
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelCls}>Portrait Image URL</label>
                      <input
                        className={inputCls}
                        value={newDesigner.image}
                        onChange={(e) =>
                          setNewDesigner({ ...newDesigner, image: e.target.value })
                        }
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelCls}>Bio</label>
                      <textarea
                        rows={2}
                        className={inputCls}
                        placeholder="Short editorial bio..."
                        value={newDesigner.bio}
                        onChange={(e) =>
                          setNewDesigner({ ...newDesigner, bio: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="editorial-pill-filled mt-5 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[11px] font-semibold tracking-[0.16em]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    ADD DESIGNER
                  </button>
                </form>

                <div className="space-y-4">
                  {designers.map((d) => (
                    <div
                      key={d.id}
                      className="grid grid-cols-1 gap-4 border border-white/10 bg-[#11100F] p-5 sm:grid-cols-12"
                    >
                      <img
                        src={d.image}
                        alt={d.name}
                        className="h-28 w-full object-cover object-top sm:col-span-2"
                      />
                      <div className="grid grid-cols-1 gap-3 sm:col-span-9 sm:grid-cols-2">
                        <input
                          className={inputCls}
                          value={d.name}
                          onChange={(e) =>
                            updateDesignerField(d.id, 'name', e.target.value)
                          }
                        />
                        <input
                          className={inputCls}
                          value={d.collection}
                          onChange={(e) =>
                            updateDesignerField(d.id, 'collection', e.target.value)
                          }
                        />
                        <input
                          className={inputCls}
                          value={d.specialty}
                          onChange={(e) =>
                            updateDesignerField(d.id, 'specialty', e.target.value)
                          }
                        />
                        <input
                          className={inputCls}
                          value={d.showTime}
                          onChange={(e) =>
                            updateDesignerField(d.id, 'showTime', e.target.value)
                          }
                        />
                        <input
                          className={`${inputCls} sm:col-span-2`}
                          value={d.image}
                          onChange={(e) =>
                            updateDesignerField(d.id, 'image', e.target.value)
                          }
                        />
                      </div>
                      <div className="flex items-start justify-end sm:col-span-1">
                        <button
                          onClick={() => {
                            setDesigners(designers.filter((item) => item.id !== d.id));
                            notify('Designer removed');
                          }}
                          className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-[#929292] transition hover:border-red-400 hover:text-red-400"
                          aria-label="Delete designer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: SCHEDULE */}
            {activeTab === 'schedule' && (
              <div className="space-y-8">
                {scheduleDays.map((day, dIdx) => (
                  <div
                    key={dIdx}
                    className="border border-white/10 bg-[#11100F] p-6 sm:p-8"
                  >
                    <div className="grid grid-cols-1 gap-4 border-b border-white/10 pb-5 sm:grid-cols-3">
                      <div>
                        <label className={labelCls}>Date Label</label>
                        <input
                          className={inputCls}
                          value={day.date}
                          onChange={(e) => updateDayField(dIdx, 'date', e.target.value)}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>Day Title</label>
                        <input
                          className={inputCls}
                          value={day.title}
                          onChange={(e) => updateDayField(dIdx, 'title', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="mt-5 space-y-4">
                      {day.events.map((ev, eIdx) => (
                        <div
                          key={eIdx}
                          className="grid grid-cols-1 gap-3 border border-white/10 bg-[#080808] p-4 sm:grid-cols-12"
                        >
                          <div className="sm:col-span-2">
                            <label className={labelCls}>Time</label>
                            <input
                              className={inputCls}
                              value={ev.time}
                              onChange={(e) =>
                                updateScheduleEvent(dIdx, eIdx, 'time', e.target.value)
                              }
                            />
                          </div>
                          <div className="sm:col-span-3">
                            <label className={labelCls}>Venue</label>
                            <input
                              className={inputCls}
                              value={ev.venue}
                              onChange={(e) =>
                                updateScheduleEvent(dIdx, eIdx, 'venue', e.target.value)
                              }
                            />
                          </div>
                          <div className="sm:col-span-6">
                            <label className={labelCls}>Event Name</label>
                            <input
                              className={inputCls}
                              value={ev.name}
                              onChange={(e) =>
                                updateScheduleEvent(dIdx, eIdx, 'name', e.target.value)
                              }
                            />
                          </div>
                          <div className="flex items-end justify-end sm:col-span-1">
                            <button
                              onClick={() => deleteScheduleEvent(dIdx, eIdx)}
                              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#929292] hover:border-red-400 hover:text-red-400"
                              aria-label="Delete event"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="sm:col-span-12">
                            <input
                              className={inputCls}
                              value={ev.detail}
                              onChange={(e) =>
                                updateScheduleEvent(dIdx, eIdx, 'detail', e.target.value)
                              }
                            />
                          </div>
                        </div>
                      ))}

                      <button
                        onClick={() => addScheduleEvent(dIdx)}
                        className="editorial-pill-outline inline-flex items-center gap-2 rounded-full px-5 py-2 text-[10px] font-semibold tracking-[0.18em]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        ADD EVENT TO {day.date}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 4: GALLERY */}
            {activeTab === 'gallery' && (
              <div className="space-y-8">
                <form
                  onSubmit={handleAddPhoto}
                  className="border border-white/10 bg-[#11100F] p-6 sm:p-8"
                >
                  <h2 className="font-serif text-2xl font-light text-[#EAD8C3]">
                    Add Gallery Photo
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className={labelCls}>Title</label>
                      <input
                        className={inputCls}
                        placeholder="Backstage Couture"
                        value={newPhoto.title}
                        onChange={(e) =>
                          setNewPhoto({ ...newPhoto, title: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Category</label>
                      <select
                        className={inputCls}
                        value={newPhoto.category}
                        onChange={(e) =>
                          setNewPhoto({ ...newPhoto, category: e.target.value })
                        }
                      >
                        <option value="Runway">Runway</option>
                        <option value="Backstage">Backstage</option>
                        <option value="Editorial">Editorial</option>
                        <option value="Collections">Collections</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Image URL</label>
                      <input
                        className={inputCls}
                        placeholder="https://images.unsplash.com/..."
                        value={newPhoto.image}
                        onChange={(e) =>
                          setNewPhoto({ ...newPhoto, image: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="editorial-pill-filled mt-5 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[11px] font-semibold tracking-[0.16em]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    ADD PHOTO
                  </button>
                </form>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {galleryItems.map((item) => (
                    <div
                      key={item.id}
                      className="border border-white/10 bg-[#11100F] p-4"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[#D5BEA4]">
                        {item.category}
                      </p>
                      <p className="mt-1 font-serif text-lg text-[#F3F1ED]">
                        {item.title}
                      </p>
                      <button
                        onClick={() => {
                          setGalleryItems(galleryItems.filter((g) => g.id !== item.id));
                          notify('Photo removed');
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-red-400 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: TICKET TIERS */}
            {activeTab === 'tickets' && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {ticketTiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="space-y-4 border border-white/10 bg-[#11100F] p-6"
                  >
                    <div>
                      <label className={labelCls}>Tier Name</label>
                      <input
                        className={inputCls}
                        value={tier.name}
                        onChange={(e) =>
                          updateTierField(tier.id, 'name', e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Price</label>
                      <input
                        className={inputCls}
                        value={tier.price}
                        onChange={(e) =>
                          updateTierField(tier.id, 'price', e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Subtitle</label>
                      <input
                        className={inputCls}
                        value={tier.subtitle}
                        onChange={(e) =>
                          updateTierField(tier.id, 'subtitle', e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Perks (one per line)</label>
                      <textarea
                        rows={4}
                        className={inputCls}
                        value={tier.perks.join('\n')}
                        onChange={(e) =>
                          updateTierField(
                            tier.id,
                            'perks',
                            e.target.value.split('\n').filter(Boolean)
                          )
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 6: BOOKINGS & INBOX */}
            {activeTab === 'bookings' && (
              <div className="space-y-8">
                <div className="border border-white/10 bg-[#11100F] p-6 sm:p-8">
                  <h2 className="font-serif text-2xl font-light text-[#EAD8C3]">
                    Ticket Reservations ({bookings.length})
                  </h2>
                  {bookings.length === 0 ? (
                    <p className="mt-4 text-sm text-[#929292]">
                      No ticket reservations yet.
                    </p>
                  ) : (
                    <div className="mt-5 space-y-3">
                      {bookings.map((bk) => (
                        <div
                          key={bk.id}
                          className="flex flex-col justify-between gap-4 border border-white/10 bg-[#080808] p-4 sm:flex-row sm:items-center"
                        >
                          <div>
                            <p className="text-xs font-semibold tracking-[0.16em] text-[#D5BEA4]">
                              {bk.id} · {bk.tierName} ({bk.price})
                            </p>
                            <p className="mt-1 font-serif text-xl text-[#F3F1ED]">
                              {bk.name}
                            </p>
                            <p className="text-xs text-[#929292]">
                              {bk.email} · {bk.phone} · {bk.createdAt}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <select
                              value={bk.status}
                              onChange={(e) =>
                                updateBookingStatus(bk.id, e.target.value)
                              }
                              className="border border-white/15 bg-[#11100F] px-3 py-1.5 text-xs text-[#F3F1ED] outline-none focus:border-[#D5BEA4]"
                            >
                              <option value="Confirmed">Confirmed</option>
                              <option value="Pending">Pending</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                            <button
                              onClick={() => deleteBooking(bk.id)}
                              className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-[#929292] hover:border-red-400 hover:text-red-400"
                              aria-label="Delete booking"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border border-white/10 bg-[#11100F] p-6 sm:p-8">
                  <h2 className="font-serif text-2xl font-light text-[#EAD8C3]">
                    Contact Inquiries ({inquiries.length})
                  </h2>
                  {inquiries.length === 0 ? (
                    <p className="mt-4 text-sm text-[#929292]">
                      No contact inquiries yet.
                    </p>
                  ) : (
                    <div className="mt-5 space-y-3">
                      {inquiries.map((inq) => (
                        <div
                          key={inq.id}
                          className="flex flex-col justify-between gap-4 border border-white/10 bg-[#080808] p-4 sm:flex-row sm:items-start"
                        >
                          <div>
                            <p className="text-xs font-semibold tracking-[0.16em] text-[#D5BEA4]">
                              {inq.subject} · {inq.createdAt}
                            </p>
                            <p className="mt-1 font-serif text-xl text-[#F3F1ED]">
                              {inq.name} ({inq.email})
                            </p>
                            <p className="mt-2 text-sm font-light text-[#F3F1ED]/80">
                              {inq.message}
                            </p>
                          </div>
                          <button
                            onClick={() => deleteInquiry(inq.id)}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 text-[#929292] hover:border-red-400 hover:text-red-400"
                            aria-label="Delete inquiry"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
