# WEBAR-04.5 — Ujian penerimaan peranti (RB-07 OPEN)

Calon v1.0.3 UAT, bukan production. UAT GitHub Pages repositori berasingan dibenarkan oleh pemilik; jangan upload ke GitHub Pages produksi atau ubah QR buku.

## 1. Mulakan
- Kaedah utama: lihat GITHUB_PAGES_UAT.md. Buka URL HTTPS staging `/QA_START.html`. Gunakan penjana kad UAT daripada portal. QR UAT membawa ke portal QA, bukan produksi.
- Windows: extract ke folder baharu, jalankan START_QA_LOCAL.bat (Python 3 diperlukan); buka http://localhost:8083/QA_START.html dalam Chrome/Edge. Jika port digunakan, hentikan pelayan lama dahulu.
- Telefon/tablet: PC dan peranti pada Wi-Fi persendirian yang sama. Pada folder ini, jalankan `python qa_server.py --bind 0.0.0.0`; buka `http://<IP-LAN-PC>:8083/QA_START.html` pada peranti. Firewall rangkaian private sahaja; hentikan pelayan selepas ujian. Jangan expose port ke Internet.
- Kamera pada telefon/tablet: perlu HTTPS dipercayai dan hostname sepadan sijil. Jika sijil sah sudah tersedia, `python qa_server.py --bind 0.0.0.0 --port 8443 --cert <cert.pem> --key <key.pem>`; buka hostname HTTPS yang sepadan. Tiada sijil disertakan. Jangan bypass amaran sijil. Jika tiada HTTPS, tandakan AR NOT TESTED. Desktop localhost boleh meminta kamera.
- Pilih pautan 3D QA atau AR QA daripada QA_START. QR asal menuju produksi; jangan gunakan QR untuk melancarkan calon. Marker asal boleh digunakan selepas calon AR dibuka. Kembali ke menu QA apabila bertukar mod supaya `qa=1` dikekalkan. Tatal ke atas dalam dok kawalan untuk panel QA 04.5.

## 2. Satu pusingan ringkas per peranti
Rekod model peranti, OS/versi, browser/versi, orientasi dan profil. Mulakan Mobile; ulang Premium serta Auto. Untuk setiap T01–T06, jalankan kedua-dua preset, slider, aksi, reset, BM/EN, putaran dan pinch/zoom. Periksa formula/metric, framing, label, tiada crash/stutter/halangan kawalan. Ulang portrait dan landscape. Untuk AR, uji kebenaran kamera, marker ID yang betul, lost/reacquire, Auto-Kekal, fallback dan navigasi. Catat jika mana-mana tidak tersedia.

## 3. Eksport bukti (per konfigurasi)
Selepas semua GLB dimuatkan, buka QA 04.5, isi model/OS/browser, cold/warm dan catatan. Klik Ukur 20 saat. Jangan ubah topik, preset, slider, profil atau sembunyikan halaman sepanjang pengukuran; selepas selesai klik Eksport bukti JSON. Sasaran purata scene tick ≥30 FPS, tiada stutter berpanjangan/context lost, semua model dimuatkan; sahkan marker stabil secara pemerhatian. Sampel valid hanya bermaksud keadaan pengukuran stabil; bukan lulus RB-07 secara automatik. Buat sampel setiap topik/profil/mod pada peranti sasaran. Auto diperiksa pemilihannya; jika sama dengan profil manual, rekod itu.

## 4. Stress ringkas dan penghantaran
Tukar 10 kali topik/profil, ubah ketinggian T04, preset T05/T06. Bandingkan resource count selepas kembali kepada konfigurasi T01 Premium sama dan semua GLB settle; perhatikan crash dan memori peranti jika tersedia. Semak cold/warm secara berasingan. Fail `DEVICE_ACCEPTANCE_CHECKLIST.csv` ialah borang rekod, semua status awal NOT TESTED; salin bagi setiap peranti dan isi PASS/FAIL/NOT TESTED beserta bukti. Muat naik fail JSON dan checklist, serta catatan/screenshot jika perlu. Jangan dedahkan persekitaran peribadi kamera.

Sasaran: Android Chrome, iPhone Safari, Android tablet dan iPad Safari (rekod peranti sebenar yang tersedia). Peranti yang tidak ada kekal NOT TESTED. RB-07, visual T02–06, padanan buku, Canva, print proof dan kebenaran deployment masih OPEN.
