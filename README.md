# Seven — 7-day fitness tracker

Expo SDK 54 / React Native 0.81.5 / TypeScript. Port React Native dari canvas
Claude Design `Seven.dc.html` — semua tabel data (LIB, ALIAS, POOL, DAYS, HOWTO,
MANDARIN, GIF_ID) disalin langsung dari sumber design, jadi keduanya selalu sama.

## Cara dapat QR code untuk Expo Go

```bash
npm install
npx expo start
```

QR code muncul di terminal. Scan pakai Expo Go (Android: aplikasi Expo Go
langsung; iOS: kamera bawaan). HP dan laptop harus di Wi-Fi yang sama.

Kalau beda jaringan atau Wi-Fi kantor memblokir:

```bash
npx expo start --tunnel
```

Tekan `r` untuk reload, `j` untuk buka debugger.

## Build APK otomatis di GitHub (gratis)

Repo ini punya workflow `.github/workflows/android.yml`. APK dibangun di runner
GitHub pakai Gradle — **tidak lewat server Expo**, jadi tidak ada kuota EAS dan
tidak perlu token apa pun. Yang terpakai hanya menit GitHub Actions (repo public:
menit standar tidak dibatasi).

Sekali setup:

```bash
tar -xzf seven-app-sdk54-v16.tar.gz && cd seven-app
git init -b main
git add -A && git commit -m "Seven v3"
# bikin repo kosong di github.com dulu, lalu:
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

Habis itu buka tab **Actions** di repo. Build jalan sendiri tiap `git push`, atau
tekan **Run workflow** untuk jalan manual. Kalau sudah hijau, buka run-nya dan
download APK di bagian **Artifacts** (`seven-1.0.0-buildN.apk`), lalu install di
HP (izinkan "install from unknown sources").

Folder `android/` tidak ikut di git — workflow bikin ulang lewat `expo prebuild`
tiap build, jadi perubahan di `app.json` selalu kebawa.

### Catatan soal tanda tangan APK

Template Expo SDK 54 menandatangani build release pakai `debug.keystore` bawaan.
Artinya APK-nya **langsung bisa dipasang** tanpa setup, dan karena keystore-nya
tetap sama tiap build, update bisa di-install menimpa versi sebelumnya. Itu cukup
untuk pakai sendiri. Untuk Play Store nanti perlu keystore sendiri — simpan
sebagai GitHub secret dan arahkan `signingConfigs.release` ke situ.

### iOS

Tidak ada job iOS di workflow ini: butuh runner macOS (menitnya dihitung 10x) dan
akun Apple Developer ($99/tahun) untuk bisa install ke iPhone. Untuk sekarang
`npx expo start` + Expo Go sudah cukup buat tes di iOS.

## Build APK manual di laptop sendiri

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

Profil `preview` menghasilkan file `.apk` yang bisa langsung di-install. Untuk
Play Store pakai `--profile production` (hasilnya `.aab`).

iOS butuh akun Apple Developer:

```bash
eas build -p ios --profile preview
```

## Struktur

| file | isi |
| --- | --- |
| `src/data.ts` | LIB, ALIAS/CANON, PAT, EXTRA, POOL, dan rencana 7 hari |
| `src/content.ts` | cue gerakan, breakdown otot, nama Mandarin |
| `src/gifs.ts` | demo GIF: id ExerciseDB yang sudah dicek + fuzzy-match ke index lokal |
| `src/logic.ts` | semua derivasi murni (set, heavy slot, pool, chart) |
| `src/store.tsx` | state + AsyncStorage + rest timer + notifikasi |
| `src/notifications.ts` | alarm rest lewat notifikasi lokal OS |
| `src/skills.ts` | dua tangga progresi (PLANCHE, HANDSTAND) + ilustrasi tiap langkah |
| `src/backup.ts` | simpan/pulihkan backup JSON (share sheet + document picker) |
| `src/body.ts` | poligon model tubuh (react-body-highlighter) untuk heat map otot |
| `src/components/ExerciseCard.tsx` | kartu satu-gerakan: demo, cue, tabel set per-set |
| `src/components/DemoImage.tsx` | render demo GIF — `recyclingKey` + prefetch, biar tidak nyangkut di gerakan sebelumnya |
| `src/screens/` | TodayScreen, ProgressScreen |
| `assets/edb-names.json` | index nama ExerciseDB (dipakai fuzzy-match demo) |
| `assets/skill/` | 16 ilustrasi langkah tangga skill (@trainwithkale) + dragon-flag.gif |

Semua progress disimpan di HP (`AsyncStorage`, key `seven.v4`). Tidak ada akun,
tidak ada server — hanya demo GIF yang butuh internet. Tab Progress punya tombol
SAVE BACKUP / RESTORE untuk file JSON, formatnya sama dengan canvas design jadi
backup bisa dipindah antara keduanya.

## Update dari dalam app

Riwayat desain disimpan lewat commit Git dan APK per rilis. Desain sebelum
Fokus set tetap tersedia pada [build-21](https://github.com/rickycandra81-ai/seven/releases/tag/build-21).
Untuk mengembalikan desain lama tanpa mencopot aplikasi, revert commit desain
di `main` dan gunakan APK dari build baru. Nomor build tetap naik agar Android
bisa memasangnya sebagai update dengan data latihan tetap tersedia.

Build yang dijalankan manual dari branch lain menghasilkan artefak untuk
pengujian. Hanya build dari `main` yang diterbitkan ke updater.

Setiap build di GitHub Actions juga diterbitkan sebagai **Release** (`build-<nomor>`).
App mengecek rilis terbaru saat dibuka, dan lewat tab **Progress → APP UPDATE**.
Kalau ada build yang lebih baru: **Update** → APK terunduh → Android minta konfirmasi
"Update" → selesai, data tetap ada.

Syarat: rilisnya harus bisa dibaca tanpa login. Pilih salah satu:
- jadikan repo ini **public**, atau
- buat repo public terpisah (mis. `seven-releases`, isi README saja), lalu di repo ini
  set **Variable** `RELEASE_REPO` = `pemilik/seven-releases` dan **Secret** `RELEASE_TOKEN`
  = fine-grained token dengan izin *Contents: Read and write* untuk repo itu.

Build lokal / Expo Go (build 0) tidak pernah menawarkan update.

## Exercises and partial workouts

Open **Exercises** at any time. Search by exercise or muscle, or expand a muscle group. Exercises in your program appear first, including substitutions and balance levels. Guides are available offline. External photos and GIFs need a connection the first time they load. Captions explain any equipment differences.

The interface and guides use English. Exercise cards retain the existing Mandarin names and pinyin. Seven preserves your own notes in their original language.

After logging at least one set, select **Finish partial workout**, optionally select **Coaching a friend** and add a note, then confirm **Lock Day**. Seven opens the next day. In **Progress → Set details**, a dash marks a skipped exercise. Locked days stay closed until Monday. You can still resume paused workouts from build 29 before Monday.

Each set, rep and unit of volume counts once. Only complete workouts increase the streak. History keeps up to 60 workouts. Backups include notes and bonus sets.

### Optional L-sit

After logging all ten exercises, choose **Optional L-sit** or continue to the next day. You can reopen the bonus from a completed day that week. Pick one of four levels and start the five-second countdown. When you finish the hold, select **Stop & save** or **Discard set**. Seven records each hold and the best time per level separately. See **Exercises → Balance** for illustrations and the [GMB progression guide](https://gmb.io/l-sit/) for background.

### Previous versions

[Build 32](https://github.com/rickycandra81-ai/seven/releases/tag/build-32) retains the earlier multilingual interface. [Build 29](https://github.com/rickycandra81-ai/seven/releases/tag/build-29) predates bonus L-sit records. [Build 23](https://github.com/rickycandra81-ai/seven/releases/tag/build-23) and its [source](https://github.com/rickycandra81-ai/seven/tree/build-23) predate support for multiple partial sessions. Finish or archive those sessions before switching to that version.

Export a backup before changing versions. To keep local data, leave Seven installed. For an in-place rollback, build from the previous tag on a separate branch with a higher Android version code and the same signing certificate. Test the APK before installing it.

### Regression checks

Run `node tests/seven.cjs` after `npm ci` to check the guide catalog, program substitutions and partial-session accounting. The Android workflow also tests a real release APK in dark mode on a Pixel 6 emulator.
