# My Notes

React Native aplikacija napravljena u Expo-u. Omogućuje unos višerednih bilješki, spremanje u Supabase i ponovno učitavanje nakon ponovnog otvaranja.

## Instalacija

Potreban je Node.js, VS Code i Supabase račun. U terminalu, u glavnoj mapi projekta, pokreni:

```bash
npm install
npx expo install @supabase/supabase-js @react-native-async-storage/async-storage react-native-url-polyfill
```

## Supabase baza

1. Izradi projekt na https://supabase.com/dashboard.
2. U SQL Editoru pokreni cijeli sadržaj datoteke `supabase/schema.sql` samo jednom, ako tablica notes još ne postoji.
3. Otvori Authentication → Sign In / Providers → Anonymous, uključi Allow anonymous sign-ins i spremi.
4. U Connect → Framework odaberi Expo / React Native i kopiraj Project URL i Publishable key.

## Povezivanje aplikacije

Kopiraj `.env.example` u novu datoteku `.env` u glavnoj mapi uz package.json i popuni stvarne vrijednosti:

```env
EXPO_PUBLIC_SUPABASE_URL=https://TVOJ-PROJEKT.supabase.co
EXPO_PUBLIC_SUPABASE_KEY=tvoj_publishable_key
```

Koristi samo javni Publishable key. Nikada ne stavljaj secret ili service_role ključ u aplikaciju. Stvarna `.env` datoteka ne smije se slati na GitHub.

## Pokretanje

Za preglednik:

```bash
npx expo start --web --clear
```

Za QR kod i pokretanje na telefonu:

```bash
npx expo start
```

## Provjera

1. Upiši tekst u polje Write a note... i klikni SAVE NOTE.
2. Provjeri da se bilješka pojavila u Saved notes.
3. Osvježi stranicu u istom pregledniku. Bilješka se treba ponovno učitati iz Supabasea.
4. U Supabaseu otvori Table Editor → notes i provjeri spremljeni redak.

Za prikaz poput zadane slike možeš spremiti svaku grupu zadataka kao jednu višerednu bilješku. Novi redovi i prazni redovi prikazuju se unutar kartice.

## Struktura

- `src/app/index.tsx` – zaslon, spremanje i učitavanje bilješki.
- `src/app/_layout.tsx` – Expo Router raspored.
- `lib/supabase.ts` – Supabase klijent i trajanje sesije.
- `supabase/schema.sql` – tablica notes i RLS pravilo.
- `.env.example` – predložak postavki.

## Ograničenja

Ova verzija podržava dodavanje i čitanje bilješki; nema automatskog spremanja, uređivanja ni brisanja. Anonimna sesija sprema se lokalno u preglednik ili na uređaj. Brisanje podataka preglednika ili korištenje drugog uređaja može stvoriti novog anonimnog korisnika. Za pristup istim bilješkama s više uređaja potrebno je dodati trajnu prijavu.