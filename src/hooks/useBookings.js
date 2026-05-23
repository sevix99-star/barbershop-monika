import { useState, useCallback } from 'react'
import { format, isSameDay } from 'date-fns'

const STORAGE_KEY = 'bookings_monika'

/** @returns {Array} all bookings from localStorage */
function getBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
}

export function useBookings() {
  const [bookings, setBookings] = useState(getBookings)

  const refresh = useCallback(() => {
    setBookings(getBookings())
  }, [])

  /**
   * @param {{ service: string, date: string, time: string, name: string, phone: string, email: string, notes: string }} booking
   */
  const addBooking = useCallback((booking) => {
    const current = getBookings()
    const duplicate = current.some(b => b.date === booking.date && b.time === booking.time)
    if (duplicate) return null
    const entry = {
      id: `bk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      ...booking,
      createdAt: new Date().toISOString(),
    }
    const updated = [...current, entry]
    saveBookings(updated)
    setBookings(updated)
    return entry
  }, [])

  /** @param {Date} date @returns {boolean} */
  const isDateFullyBooked = useCallback((date) => {
    const dateStr = format(date, 'yyyy-MM-dd')
    const day = date.getDay()
    const totalSlots = day === 6 ? 10 : 18 // sat: 09-14 every 30m = 10; weekday: 09-18 = 18
    const booked = getBookings().filter(b => b.date === dateStr).length
    return booked >= totalSlots
  }, [])

  /** @param {Date} date @returns {string[]} */
  const getBookedSlotsForDate = useCallback((date) => {
    const dateStr = format(date, 'yyyy-MM-dd')
    return getBookings()
      .filter(b => b.date === dateStr)
      .map(b => b.time)
  }, [])

  /** @param {string} id */
  const cancelBooking = useCallback((id) => {
    const updated = getBookings().filter(b => b.id !== id)
    saveBookings(updated)
    setBookings(updated)
  }, [])

  const exportAsJSON = useCallback(() => {
    const data = getBookings()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rezerwacje_monika_${format(new Date(), 'yyyy-MM-dd')}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [])

  const exportAsCSV = useCallback(() => {
    const data = getBookings()
    const headers = ['id', 'data', 'godzina', 'usługa', 'imię', 'telefon', 'email', 'uwagi', 'utworzono']
    const rows = data.map(b => [
      b.id, b.date, b.time, b.service, b.name, b.phone, b.email, b.notes || '', b.createdAt
    ])
    const csv = [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rezerwacje_monika_${format(new Date(), 'yyyy-MM-dd')}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }, [])

  return { bookings, addBooking, isDateFullyBooked, getBookedSlotsForDate, cancelBooking, exportAsJSON, exportAsCSV, refresh }
}
