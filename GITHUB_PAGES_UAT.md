# WEBAR-04.5 — GitHub Pages UAT (owner-managed, NOT DEPLOYED)

1. Cipta repositori staging berasingan, contohnya `omboh-ar-uat`. Jangan timpa repo `omboh-ar` produksi. Semak hak pengedaran aset dan tiada data peribadi sebelum menjadikan repo public. Pages boleh diakses umum; jangan muat naik bukti JSON peranti pelajar.
2. Extract ZIP. Upload **isi** folder ZIP ke root repo, termasuk `.nojekyll`, `index.html`, `QA_START.html`, `assets/`, `js/`, `libs/` dan `01_MARKER_UNTUK_MASUK_BUKU/`. Kekalkan struktur dan huruf besar/kecil. Jangan upload ZIP sebagai satu fail. GitHub Desktop boleh membantu upload banyak fail.
3. Settings > Pages > Build and deployment > Deploy from a branch > `main` > `/(root)` > Save. Aktifkan Enforce HTTPS jika tersedia. Semak deployment berjaya di Actions/Pages dan gunakan URL sebenar yang GitHub beri.
4. Contoh URL **belum wujud/disahkan**: `https://kelasaihaa.github.io/omboh-ar-uat/QA_START.html`. Buka URL sebenar di Android Chrome / iPhone Safari / tablet. Pilih AR QA untuk kamera atau 3D QA. Benarkan kamera; jika gagal, rekod bukti dan cuba 3D QA. Jangan bypass amaran keselamatan. QR asal tetap menuju produksi.
5. Di portal QA, buka Penjana kad marker QR UAT. Ia menggunakan imej marker ID 1–6 dan reka bentuk penjana asal, tetapi mengisi URL halaman QA staging secara automatik apabila diakses melalui HTTPS. Semak URL, pilih topik dan format, klik Kemaskini, muat turun PNG. Ulang enam kali. Imbas QR baharu untuk sahkan portal QA; pilih AR QA kemudian imbas marker. Untuk cetakan ujian, utamakan format lebar. Kad asal dan penjana asal kekal tidak berubah. Kad UAT bukan untuk buku.
6. Ikut QA_DEVICE_PROTOCOL.md, ukur 20 saat setiap konfigurasi, eksport JSON, lengkapkan DEVICE_ACCEPTANCE_CHECKLIST.csv. Simpan bukti peribadi secara tempatan dan hantar melalui chat, bukan public repo.

RB-07, visual T02–06, hak/pemetaan buku, Canva/print dan penerbitan produksi kekal terbuka. Tiada deployment dibuat oleh pembantu.

Rujukan: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site ; https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
