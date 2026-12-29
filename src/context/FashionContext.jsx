import { createContext, useContext, useEffect, useState } from 'react';
import {
  ABOUT_IMAGE,
  DESIGNERS,
  GALLERY_ITEMS,
  HERO_IMAGE,
  RUNWAY_IMAGE,
  SCHEDULE_DAYS,
  TICKETS_BG_IMAGE,
  TICKET_TIERS,
} from '../data/fashionData';

const STORAGE_KEY = 'fw2026_cms_data_v1';

const DEFAULT_STATE = {
  eventInfo: {
    brandTop: 'FASHION',
    brandBottom: 'WEEK',
    heroLine1: 'Beyond',
    heroLine2: 'the',
    heroLine3: 'Runway.',
    heroSubtitle: 'A celebration of fashion, identity, art and creative expression.',
    eventDate: 'APR 12–14, 2026',
    eventLocation: 'THE GRAND ARENA, DELHI',
    heroImage: HERO_IMAGE,
    aboutEyebrow: 'ABOUT THE SHOW',
    aboutTitle: 'Where Fashion Becomes Art.',
    aboutDescription:
      "Fashion Week is a celebration of creativity, bringing together the world's most visionary designers, trendsetters and fashion enthusiasts under one roof. Across three unforgettable evenings, heritage craftsmanship collides with bold avant-garde storytelling.",
    aboutImage: ABOUT_IMAGE,
    runwayTitle: 'The Art of The Runway.',
    runwayDescription:
      'Witness breathtaking collections, luminous stage architecture, live orchestral scores, and an unforgettable couture experience.',
    runwayImage: RUNWAY_IMAGE,
    ticketsBgImage: TICKETS_BG_IMAGE,
    contactAddress: 'Diplomatic Enclave, Chanakyapuri, New Delhi 110021',
    contactEmail: 'concierge@fashionweek2026.com',
    contactPhone: '+91 11 4089 2200',
  },
  designers: DESIGNERS,
  scheduleDays: SCHEDULE_DAYS,
  galleryItems: GALLERY_ITEMS,
  ticketTiers: TICKET_TIERS,
  bookings: [
    {
      id: 'BK-1001',
      name: 'Rhea Kapoor',
      email: 'rhea@atelier.in',
      phone: '+91 98201 11234',
      tierId: 'front-row',
      tierName: 'Front Row',
      price: '₹9,999',
      status: 'Confirmed',
      createdAt: '2026-12-28',
    },
  ],
  inquiries: [],
};

const FashionContext = createContext(null);

export function FashionProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_STATE, ...parsed };
      }
    } catch {
      // ignore corrupted storage
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore quota errors
    }
  }, [data]);

  const updateEventInfo = (patch) =>
    setData((prev) => ({
      ...prev,
      eventInfo: { ...prev.eventInfo, ...patch },
    }));

  const setDesigners = (designers) =>
    setData((prev) => ({ ...prev, designers }));

  const setScheduleDays = (scheduleDays) =>
    setData((prev) => ({ ...prev, scheduleDays }));

  const setGalleryItems = (galleryItems) =>
    setData((prev) => ({ ...prev, galleryItems }));

  const setTicketTiers = (ticketTiers) =>
    setData((prev) => ({ ...prev, ticketTiers }));

  const addBooking = (booking) =>
    setData((prev) => ({
      ...prev,
      bookings: [
        {
          ...booking,
          id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
          status: 'Confirmed',
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.bookings,
      ],
    }));

  const updateBookingStatus = (id, status) =>
    setData((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
    }));

  const deleteBooking = (id) =>
    setData((prev) => ({
      ...prev,
      bookings: prev.bookings.filter((b) => b.id !== id),
    }));

  const addInquiry = (inquiry) =>
    setData((prev) => ({
      ...prev,
      inquiries: [
        {
          ...inquiry,
          id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.inquiries,
      ],
    }));

  const deleteInquiry = (id) =>
    setData((prev) => ({
      ...prev,
      inquiries: prev.inquiries.filter((i) => i.id !== id),
    }));

  const resetToDefaults = () => {
    setData(DEFAULT_STATE);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <FashionContext.Provider
      value={{
        ...data,
        updateEventInfo,
        setDesigners,
        setScheduleDays,
        setGalleryItems,
        setTicketTiers,
        addBooking,
        updateBookingStatus,
        deleteBooking,
        addInquiry,
        deleteInquiry,
        resetToDefaults,
      }}
    >
      {children}
    </FashionContext.Provider>
  );
}

export function useFashion() {
  const ctx = useContext(FashionContext);
  if (!ctx) throw new Error('useFashion must be used inside FashionProvider');
  return ctx;
}
