# My Notes

React Native aplikacija izrađena pomoću Expo-a i Supabasea. Omogućuje anonimno povezivanje korisnika, spremanje višerednih bilješki u bazu podataka i njihovo ponovno učitavanje nakon ponovnog otvaranja.

## Pokretanje

1. Instaliraj Node.js i VS Code.
2. Instaliraj pakete:

   ```bash
   npm install
   npx expo install --fix
   ```

3. U Supabase Dashboardu napravi projekt.
4. U SQL Editoru pokreni sadržaj datoteke `supabase/schema.sql` (samo jednom, ako tablica `notes` još ne postoji).
5. Uključi `Authentication → Sign In / Providers → Anonymous → Allow anonymous sign-ins`.
6. Kopiraj `.env.example` u `.env` i unesi Project URL i Publishable key.
7. Pokreni aplikaciju u pregledniku:

   ```bash
   npx expo start --web --clear
   ```

## Sigurnost

Koristi samo Supabase Publishable key. Nikada ne stavljaj `secret` ili `service_role` ključ u aplikaciju. Stvarna `.env` datoteka ne smije se uploadati na GitHub.

## Struktura

- `src/app/index.tsx` – zaslon, spremanje i učitavanje bilješki.
- `src/app/_layout.tsx` – Expo Router raspored.
- `lib/supabase.ts` – Supabase klijent i trajanje sesije.
- `supabase/schema.sql` – tablica `notes` i RLS pravilo.
- `.env.example` – predložak postavki.

Više uputa nalazi se u ovoj datoteci i u `supabase/schema.sql`.
