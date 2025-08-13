import { useState, useEffect } from 'react';

// Data types
export interface Notice {
  id: number;
  title: string;
  message: string;
  date: string;
  image?: string;
}

export interface Booking {
  id: number;
  resource: string;
  description: string;
  availableSlots: string[];
}

export interface LibraryItem {
  id: number;
  name: string;
  category: string;
  size: string;
  date: string;
  url: string;
}

export interface Invoice {
  id: number;
  number: string;
  amount: number;
  status: 'paid' | 'unpaid';
  dueDate: string;
  description: string;
  paidDate?: string;
  details: {
    [key: string]: number;
  };
}

export interface CommunityPost {
  id: number;
  author: string;
  avatar: string;
  message: string;
  date: string;
  time: string;
  replies: number;
}

export interface MyHome {
  apartmentNumber: string;
  address: string;
  tenantName: string;
  contractStart: string;
  contractEnd: string;
  rentAmount: number;
  services: Array<{
    id: number;
    title: string;
    description: string;
    status: string;
    date: string;
    priority: string;
  }>;
  contact: {
    propertyManager: string;
    phone: string;
    email: string;
    emergencyPhone: string;
  };
  parkingSpot: string;
  storageRoom: string;
}

export interface Offer {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
  badge: string;
  price: string;
}

// Custom hooks for data fetching
export function useNotices(): Notice[] {
  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    // In a real app, this would be an API call
    const loadNotices = async () => {
      try {
        const data = require('../data/notices.json');
        setNotices(data);
      } catch (error) {
        console.error('Error loading notices:', error);
      }
    };

    loadNotices();
  }, []);

  return notices;
}

export function useBookings(): Booking[] {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const data = require('../data/bookings.json');
        setBookings(data);
      } catch (error) {
        console.error('Error loading bookings:', error);
      }
    };

    loadBookings();
  }, []);

  return bookings;
}

export function useLibrary(): LibraryItem[] {
  const [library, setLibrary] = useState<LibraryItem[]>([]);

  useEffect(() => {
    const loadLibrary = async () => {
      try {
        const data = require('../data/library.json');
        setLibrary(data);
      } catch (error) {
        console.error('Error loading library:', error);
      }
    };

    loadLibrary();
  }, []);

  return library;
}

export function useInvoices(): Invoice[] {
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  useEffect(() => {
    const loadInvoices = async () => {
      try {
        const data = require('../data/invoices.json');
        setInvoices(data);
      } catch (error) {
        console.error('Error loading invoices:', error);
      }
    };

    loadInvoices();
  }, []);

  return invoices;
}

export function useCommunity(): CommunityPost[] {
  const [community, setCommunity] = useState<CommunityPost[]>([]);

  useEffect(() => {
    const loadCommunity = async () => {
      try {
        const data = require('../data/community.json');
        setCommunity(data);
      } catch (error) {
        console.error('Error loading community:', error);
      }
    };

    loadCommunity();
  }, []);

  return community;
}

export function useMyHome(): MyHome | null {
  const [myHome, setMyHome] = useState<MyHome | null>(null);

  useEffect(() => {
    const loadMyHome = async () => {
      try {
        const data = require('../data/myhome.json');
        setMyHome(data);
      } catch (error) {
        console.error('Error loading my home:', error);
      }
    };

    loadMyHome();
  }, []);

  return myHome;
}

export function useOffers(): Offer[] {
  const [offers, setOffers] = useState<Offer[]>([]);

  useEffect(() => {
    const loadOffers = async () => {
      try {
        const data = require('../data/offers.json');
        setOffers(data);
      } catch (error) {
        console.error('Error loading offers:', error);
      }
    };

    loadOffers();
  }, []);

  return offers;
}
