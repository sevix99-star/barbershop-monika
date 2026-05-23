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

## Priority 4 — Visual Density (styl gazetowy jak na wzorze)

Wzorzec: vintage French newspaper, gęsto zapakowane ogłoszenia, ozdobne ramki, zero pustego miejsca.

- [ ] **Hero**: dodaj 2-kolumnowy układ (lewa: tytuł + CTA, prawa: lista usług ze statystykami) — class `grid-hero-new: grid-cols-[3fr_2fr]`. Zmniejsz padding sekcji z `py-16` → `py-8`.
- [ ] **ServicesSection**: przebuduj karty usług na układ gazety — każda karta to `.ad-box-frame` (podwójna ramka), cena jako `text-numeral` duża, siatka 3×2. Dodaj `rule-ornament` między gridiem a nagłówkiem.
- [ ] **BookingSection wizard**: zmniejsz padding `.wizard-inner` z `p-8` → `p-5`, dodaj ozdobną ramkę wokół całego panelu rezerwacji (`.ad-box-frame`).
- [ ] **Ornamentalne divdery między sekcjami**: pomiędzy każdą sekcją (Hero↔Services, Services↔About, About↔Booking, Booking↔Map) dodaj `<div class="rule-ornament">✦</div>` zamiast samego `<hr>`.
- [ ] **AboutSection**: 3 kolumny z cytatem środkowym — text-script duże cytaty, boczne kolumny z faktami o salonie. Oddzielone `column-rule`.
- [ ] **MapSection**: dodaj prawdziwą zawartość do lewej kolumny — adres + godziny jako ozdobna tabelka, nie sam tekst.
- [ ] **Przyciski CTA**: w Hero główny przycisk rezerwacji niech będzie `btn-vintage` owinięty w `.ad-box` (ramka wokół przycisku jak w ogłoszeniu gazetowym).

## Backlog
- [ ] Wysyłanie SMS potwierdzenia (Twilio/smsapi.pl)
- [ ] Wysyłanie e-mail potwierdzenia (EmailJS)
- [ ] Google Calendar sync
- [ ] Panel admina: filtrowanie po dacie
- [ ] Liczba dostępnych terminów na karcie dnia
