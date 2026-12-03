# Pemulihan kode Seven Android build 21

Arsip ini berasal dari APK `com.ricky.seven` versi `1.0.0`, versionCode `21`. Berkas yang diperiksa identik byte demi byte dengan [APK rilis build-21](https://github.com/rickycandra81-ai/seven/releases/tag/build-21).

```text
SHA-256 74eb94ad12eeaef926cae141c763ec806b564fc242b99cdd937f9fa479aa9080
```

Source TypeScript asli untuk build ini ada pada [commit 1b64fb0](https://github.com/rickycandra81-ai/seven/tree/1b64fb097bddef3dac43e2e135e2b166f7db2f42). Gunakan source tersebut untuk melanjutkan pengembangan.

Inventaris APK diperiksa dengan REA. ID bukti `ev_e5ad60a42ada675806fae73b5e217d4ae461b592a0bed2775bc8260462390ed8`.

## Isi

- `hermes/modules/` memuat hasil dekompilasi seluruh 933 modul Metro, termasuk aplikasi dan dependensi. `hermes/hermes-bytecode.hasm` berisi instruksi seluruh 10.084 fungsi Hermes v96.
- `android/jadx.zip` berisi hasil dekompilasi Java dan resource Android yang dapat dibaca. JADX 1.5.7 melaporkan 118 error selama dekompilasi. Bagian yang terdampak dapat ditelusuri di Smali.
- `android/smali/` memuat disassembly per file DEX. Jumlah kelas setiap ZIP diperiksa terhadap tabel kelas di DEX asli. `android/com/ricky/seven/` menampilkan hasil dekompilasi kelas dengan namespace aplikasi.
- `native/` berisi disassembly bagian ELF executable dari seluruh 68 library native, satu ZIP per ABI. File `inventory.json` mencatat library, hash, dan bagian ELF yang dibaca. Mode ARM/Thumb memakai simbol yang tersedia dan perkiraan pada bagian tanpa simbol. Penyelarasan instruksi atau batas fungsi pada bagian tersebut dapat berbeda dari source.
- `coverage.json` mencatat jumlah keluaran yang diverifikasi.

JavaScript dan Java hasil dekompilasi dapat kehilangan nama, tipe, dan struktur asli. ZIP native berisi assembly, dan source C/C++ asli tidak dapat direkonstruksi persis dari APK. Hasil pemulihan ini belum dibangun ulang atau dijalankan. Library pihak ketiga tetap tunduk pada lisensi masing-masing. Metadata lisensi yang tersimpan di APK ikut disalin bersama resource JADX.
