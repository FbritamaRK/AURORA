# AURORA
Jalankan: `npm install`, `npm run foto` (unduh foto), lalu `npm run dev`.

Sebelum dipublikasikan:
- Foto: public/images/{hero,about,reykjavik,tromso,rovaniemi,abisko}.jpg
- Nomor WhatsApp dan harga: src/data.js
- Email, media sosial, Privacy Policy: src/sections/Footer.jsx dan Hero.jsx
- Testimoni asli: src/sections/Testimonials.jsx
- src/reactbits berisi komponen dari React Bits (github.com/DavidHDev/react-bits)

## Deploy (Vercel)
1. `npm install && npm run foto`, pastikan folder public/images terisi, lalu `npm run build`.
2. `npx vercel --prod` (atau unggah folder `dist` ke Netlify).

Sebelum dipakai sungguhan: harga dan isi paket di src/data.js adalah CONTOH; nomor WhatsApp, email, dan media sosial belum asli.
