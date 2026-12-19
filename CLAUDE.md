# VAREN na iPhone'a (varen-ios)

Aplikacja iOS (Capacitor 8, Swift Package Manager) — okno nad `https://varen.pl/app?source=ios`, jak aplikacja na Androida
(`_apps/varen-android`, TWA). Właściciel sklepu → panel `/pwa`, klient → Strefa. Identyfikator `pl.varen.app`,
rekord w App Store Connect: aplikacja 6841071799 (VAREN, polski, SKU varen-ios). Zespół Apple `AC9U7H9JK5` (konto osoby prywatnej).

## Status (30.11.2026)
- Projekt wygenerowany na Windowsie (`npx cap add ios`) + `scripts/przygotuj.py` (pion, pl, szyfrowanie, ikona 1024 z `public/brand/varen-mark-maskable.svg`).
- Tylko iPhone (`TARGETED_DEVICE_FAMILY = 1`).
- Budowa w chmurze: `.github/workflows/testflight.yml` (ręcznie, Mac GitHuba, podpis automatyczny kluczem App Store Connect API, wysyłka do TestFlight).

- 19.12.2026: budowa 7 w TestFlight (grupa „Zespół VAREN”) — dopisane domeny sklepów dodanych po październiku.
- Serwer VAREN NIE sprawdza jeszcze `VarenApp-iOS`, więc blokada zakupów cyfrowych (niżej) nie działa — do zrobienia przed App Store.

## Decyzje ownera
- 30.11.2026: **bez zakupów treści cyfrowych w aplikacji** (wytyczna Apple 3.1.1) — kursy, e-booki, audiobooki, Klub, Ścieżki
  nie są kupowane na iPhonie; treści kupione wcześniej działają. Sesje, warsztaty, produkty fizyczne — normalnie.
  Aplikację rozpoznaje dopisek `VarenApp-iOS` w User-Agent (`capacitor.config.json` → `ios.appendUserAgent`).

## Twarde reguły
- Klucz `.p8` tylko w `secrets/` (poza git) i w sekretach repo GitHub — nigdy w repo ani w rozmowie.
- `allowNavigation` tylko domeny VAREN/SILERS i domeny sklepów (nowa domena sklepu = dopisać, jak w Androidzie).
- Przed zgłoszeniem do App Store: funkcje natywne (push przez APNs — wytyczna 4.2), konto testowe dla recenzenta,
  status przedsiębiorcy UE (DSA) w Business, zrzuty 6,9" iPhone.
