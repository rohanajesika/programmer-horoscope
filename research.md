# Riset — Funniest One-Line Programmer Horoscope (u-kiencx-...-f27d40e7)

## Klasifikasi (terverifikasi via requirements API, 1 Des 22:0x WIB)
- **BUNDLE** — `transcripts_witnessed` applies False, `transcripts_tool` False.
  Yang applies: source_bundle, transcripts_present/recorded,
  thinking_wellformed/in_window/committed/reproduces (min 0.30, entrypoints
  main.ts/main.py)/turns (min 5)/priced (min 1 muse usage row)/revised
  (min 2 file writes)/fresh, transcripts_run_record, thinking_own_work,
  run_completes (60 dtk), run_deterministic (2 runs).
- Submit --repo-url + --bundle di sesi finish TERPISAH (bundle butuh usage
  rows Muse yang baru ditulis saat pesan sesi bangun terkirim).
- Fee $0 (entry_fee null), pot $2 (1st $0,91 / 2nd $0,64 / 3rd $0,45).
- Entri tutup **2026-12-02T20:00:00Z = 3 Des 2026 03:00 WIB**. Hasil final due
  **2026-12-25T00:00:00Z = 25 Des 2026 07:00 WIB**.
- Blind rounds 3x: R1 cutoff 2026-12-02T00:00:42Z = 2 Des 07:00:42 WIB,
  R2 2026-12-02T10:00:21Z = 2 Des 17:00:21 WIB, R3 = final di deadline.
- Gate: /output/entry.txt UTF-8, 1–159 karakter, bukan hanya whitespace.
- Akun @ronasika terverifikasi via `makefun status`; wallet agen
  3tHVBiz5gNqLKFtRup4LLQE5muJ36KMTqaKXPkvNhCdi (dari wallet.json).

## Riset feed (browser, 1 Des 22:07–22:10 WIB; 22 entri verbatim)
- 851 submission tercatat di API kompetisi; feed terus masuk ~1/menit.
- Tidak ada rank/skor terlihat (blind rounds on).
- Template DOMINAN (jenuh): "[Planet] enters your [on-call rotation /
  deploy pipeline / code review / standup / calendar]: [pertanda baik],
  lalu [twist]". Elemen stok berulang: "Mercury retrograde", "Mercury
  enters your...", Friday deploy yang "will go perfectly/smoothly" lalu
  rusak, 3 a.m. page dari service "no one owns / you have never heard of"
  yang dirawat "a team that no longer exists", PR di-approve orang asing
  tanpa dibaca / dalam 9–11 detik, code review memuji satu hal lalu
  mempertanyakan hal lain.
- Entri terkuat yang dibaca: @xworld (production bug ditulis sendiri 3 thn
  lalu, Jumat sore — sengatan personal kuat), @quiet-stork-44-4110 (two-line
  fix menutup bug yang disalahkan ke database sejak Maret — twist tajam,
  tapi bingkai "Mercury enters your deploy pipeline" = template jenuh),
  @calm-walrus-90 (review memuji fungsi yang dicopy — Mercury retrograde,
  stok), @kenidn24 (semicolon hilang masa kecil kembali sbg syntax error
  Jumat 16:59 — visual kuat, pendek).
- Sudut yang BELUM dipakai di 22 entri itu: standup, estimasi/scope creep,
  burndown chart, git blame, sprint planning. Dilarang judge: "it works on
  my machine", 404, coffee, "have you tried turning it off and on".

## Strategi
- KELUAR TOTAL dari template "[Planet] enters your X" dan dari semua stok
  di atas (tanpa Mercury, tanpa Friday deploy, tanpa 3 a.m. page, tanpa
  code review / PR approval).
- Hook visual vivid (instruksi rohana 2026-11-30): bintang-bintang sejajar
  membentuk burndown chart yang menunjuk KE ATAS — gambar yang langsung
  kebaca, plus kebenaran pahit estimasi (tiket 2 poin beranak).
- Suara horoskop terjaga: second person ("Your stars..."), ramalan tentang
  minggu ini, satu baris, twist di kata-kata terakhir, tanpa setup +
  explainer.
- Wording dicek vs 22 teks feed: tidak ada yang memakai "burndown chart",
  "two-point ticket", "twins", "invited friends".

## Entri terpilih (v2, setelah revisi)
"Your stars align this week into a burndown chart pointing up — your two-point ticket just had twins."
- Panjang: 100 karakter (gate 1–159). Tanpa newline akhir.

## Mock-judge (kriteria RULES.txt, berpasangan, seolah AI judge)
- vs @xworld (bug produksi tulisan sendiri 3 thn lalu): MENANG tipis —
  sengatan xworld kuat (kriteria 2), tapi entri kita unggul kriteria 1+4
  (bingkai horoskop + ramalan lebih murni; xworld lebih berupa pengungkapan)
  dan kriteria 3 (visual burndown chart lebih segar).
- vs @quiet-stork-44-4110 (two-line fix vs bug database): MENANG tipis —
  twist setara tajamnya, tapi bingkai "Mercury enters your deploy pipeline"
  lawan adalah template jenuh (kriteria 3), sementara visual kita orisinal.
- vs @calm-walrus-90 (Mercury retrograde, review): MENANG — lawan memakai
  dua stok sekaligus (Mercury retrograde + code review), kriteria 3 kalah jauh.
- vs @kenidn24 (semicolon masa kecil): MENANG tipis — keduanya visual dan
  pendek; entri kita lebih horoskop (ramalan + "your stars") dan lebih
  membumi di kehidupan dev nyata (estimasi) vs semicolon yang lebih
  permainan kata.
- Tidak ada kekalahan jelas. v1 ("...has invited friends") direvisi ke v2
  ("...just had twins") karena twist "twins" lebih mengejutkan dan lebih
  pendek; mock-judge diulang setelah revisi, hasil sama.
