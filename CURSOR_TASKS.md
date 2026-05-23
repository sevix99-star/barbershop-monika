# Tasks for Cursor Agent

## Priority 1 — Polish ✅ DONE
- [x] Sprawdź wszystkie komponenty pod kątem spójności typografii
- [x] Dodaj hover states do wszystkich interaktywnych elementów
- [x] Popraw mobile responsiveness (breakpoint < 640px)
- [x] Sprawdź accessibility (ARIA labels, focus management)
- [x] Napraw grid layout na mobile (AboutSection, MapSection)

## Priority 2 — Refinements ✅ DONE
- [x] Dodaj CSS animations: fade-in on scroll (IntersectionObserver) — src/hooks/useFadeIn.js
- [x] Popraw Calendar — highlight current week — isSameWeek + var(--paper-dk)
- [x] Dodaj print stylesheet dla Admin Panel — @media print w paper.css
- [ ] Zoptymalizuj SVG engravings (reduce path complexity)
- [x] Dodaj toast notification po udanej rezerwacji — src/components/Toast.jsx
- [ ] Hero — zastąp placeholder prawdziwym zdjęciem salonu
- [x] Zoptymalizuj Google Fonts — preload + display=swap w index.html

## Priority 3 — SEO & Performance ✅ DONE (by Claude)
- [x] Uzupełnij meta tags w index.html (og:image — pending real photo)
- [x] Dodaj favicon (scissors SVG sepia/ink) — public/favicon.svg
- [ ] Sprawdź lighthouse score
- [x] Lazy-load Google Fonts — display=swap + preload
- [x] Dodaj structured data (LocalBusiness schema.org) — HairSalon JSON-LD

## Backlog
- [ ] Wysyłanie SMS potwierdzenia (Twilio/smsapi.pl)
- [ ] Wysyłanie e-mail potwierdzenia (EmailJS)
- [ ] Google Calendar sync
- [ ] Panel admina: filtrowanie po dacie
- [ ] Liczba dostępnych terminów na karcie dnia
