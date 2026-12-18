<script setup>
// ============================================================
// KKN Student Search — Nuxt 3 page
// Route: /kkn  (atau /kkn?periode=2026-2027-ganjil)
// Tambah periode baru cukup tambah entry di PERIODS di bawah.
// ============================================================
const PERIODS = {
  '2026-2027-ganjil': {
    label: '2026/2027 Ganjil (Jan–Feb 2027)',
    csv: 'https://docs.google.com/spreadsheets/d/1VSatGsS5BHYtAoBvz_YtEBDjUTDqcQs_/edit?usp=sharing',
    sheetName: 'Plotting', // nama tab sheet sumber data
  },
  '2026-2027-genap': {
    label: '2026/2027 Genap (Jul–Ags 2027)',
    csv: 'PASTE_URL_2026_2027_GENAP_HERE',
  },
  // '2025-2026-ganjil': { label: '...', csv: 'https://docs.google.com/...' },
}
const DEFAULT_PERIOD = '2026-2027-ganjil'

const MIN_CHARS = 2
const MAX_RESULTS = 40
const CACHE_TTL = 30 * 60 * 1000 // 30 minutes

const route = useRoute()
const router = useRouter()

// ---- active period ----
const activeSlug = computed(() => {
  const s = String(route.query.periode || DEFAULT_PERIOD)
  return PERIODS[s] ? s : DEFAULT_PERIOD
})
const active = computed(() => PERIODS[activeSlug.value])

// ---- state ----
const students = ref([])
const loading = ref(true)
const errorMsg = ref('')
const query = ref('')
const filterKab = ref('')
const filterFak = ref('')
const kabOptions = ref([])
const fakOptions = ref([])

// ---- csv parsing (quoted fields, commas, newlines) ----
function parseCSV(text) {
  const rows = []
  let row = [], cur = '', inQ = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') { cur += '"'; i++ } else inQ = false
      } else cur += c
    } else if (c === '"') inQ = true
    else if (c === ',') { row.push(cur); cur = '' }
    else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = '' }
    else if (c !== '\r') cur += c
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row) }
  return rows
}

function norm(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()
}

function cacheKey(slug) { return `kkn_search_v1_${slug}` }

// Ubah URL /edit biasa menjadi URL export CSV (gviz).
// Wajib: file berupa native Google Sheet (bukan .xlsx) dan share "Anyone with link".
function toCsvUrl(u, sheetName) {
  const m = String(u).match(/spreadsheets\/d\/([a-zA-Z0-9-_]+)/)
  if (m && !/output=csv|\/pub\?/.test(u)) {
    return `https://docs.google.com/spreadsheets/d/${m[1]}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName || 'Plotting')}`
  }
  return u
}

async function loadPeriod(slug) {
  loading.value = true
  errorMsg.value = ''
  students.value = []
  query.value = ''
  filterKab.value = ''
  filterFak.value = ''
  const url = toCsvUrl(PERIODS[slug].csv, PERIODS[slug].sheetName)

  // browser cache per period
  try {
    const raw = localStorage.getItem(cacheKey(slug))
    if (raw) {
      const c = JSON.parse(raw)
      if (Date.now() - c.t < CACHE_TTL && c.url === url && c.data?.length) {
        boot(c.data)
        loading.value = false
        return
      }
    }
  } catch { /* ignore broken cache */ }

  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const text = await res.text()
    if (/^\s*</.test(text))
      throw new Error('respons berupa HTML, bukan CSV — pastikan file sudah "Save as Google Sheets" dan dibagikan "Anyone with the link"')
    const rows = parseCSV(text)
    if (!rows.length) throw new Error('empty sheet')
    const head = rows[0].map(norm)
    const idx = {
      kel: head.indexOf('no. kelompok'),
      dpl: head.indexOf('dosen pembimbing lapangan'),
      kab: head.indexOf('lokasi kabupaten'),
      kec: head.indexOf('lokasi kecamatan'),
      desa: head.indexOf('desa'),
      npm: head.indexOf('npm'),
      nama: head.indexOf('nama'),
      prodi: head.indexOf('nama prodi'),
      fak: head.indexOf('fakultas'),
    }
    if (idx.nama === -1 || idx.npm === -1) throw new Error('format kolom tidak dikenali')
    const data = rows.slice(1)
      .filter(r => r[idx.nama])
      .map(r => ({
        kel: (r[idx.kel] || '').trim(),
        dpl: (r[idx.dpl] || '').trim(),
        kab: (r[idx.kab] || '').trim(),
        kec: (r[idx.kec] || '').trim(),
        desa: (r[idx.desa] || '').trim(),
        npm: (r[idx.npm] || '').trim(),
        nama: (r[idx.nama] || '').trim(),
        prodi: (r[idx.prodi] || '').trim(),
        fak: (r[idx.fak] || '').trim(),
      }))
    if (!data.length) throw new Error('no rows')
    try { localStorage.setItem(cacheKey(slug), JSON.stringify({ t: Date.now(), url, data })) } catch { /* ignore */ }
    boot(data)
  } catch (e) {
    errorMsg.value = `Gagal memuat data periode ini. Pastikan sheet sudah dipublish (File → Share → Publish to web) dan URL CSV sudah benar. (${e.message})`
  } finally {
    loading.value = false
  }
}

function boot(data) {
  students.value = data
  kabOptions.value = [...new Set(data.map(s => s.kab).filter(Boolean))].sort()
  fakOptions.value = [...new Set(data.map(s => s.fak).filter(Boolean))].sort()
}

// ---- searching ----
const matches = computed(() => {
  const q = norm(query.value)
  const tokens = q.split(/\s+/).filter(Boolean)
  const hasFilter = filterKab.value || filterFak.value
  if (!tokens.length && !hasFilter) return null // tampilkan prompt awal
  return students.value.filter(s => {
    if (filterKab.value && s.kab !== filterKab.value) return false
    if (filterFak.value && s.fak !== filterFak.value) return false
    if (!tokens.length) return true
    const hay = norm(s.nama) + ' ' + s.npm
    return tokens.every(t => hay.includes(t))
  })
})

// ---- period switching via URL (?periode=...) ----
function switchPeriod(slug) {
  router.push({ query: { ...route.query, periode: slug } })
}

watch(activeSlug, (slug) => loadPeriod(slug), { immediate: true })

useHead({
  title: computed(() => `Cari Kelompok KKN — ${active.value.label}`),
})
</script>

<template>
  <div class="kkn-page">
    <div class="kkn-box">
      <h3 class="kkn-title">Cari Kelompok KKN</h3>
      <p class="kkn-sub">{{ active.label }}</p>

      <!-- period tabs -->
      <div v-if="Object.keys(PERIODS).length > 1" class="kkn-tabs">
        <button
          v-for="(p, slug) in PERIODS"
          :key="slug"
          class="kkn-tab"
          :class="{ 'is-active': slug === activeSlug }"
          @click="switchPeriod(slug)"
        >{{ p.label }}</button>
      </div>

      <input
        v-model="query"
        class="kkn-input"
        type="search"
        autocomplete="off"
        placeholder="Nama atau NPM… (min. 2 karakter)"
      >

      <div class="kkn-row">
        <select v-model="filterKab" class="kkn-select">
          <option value="">Semua Kabupaten</option>
          <option v-for="k in kabOptions" :key="k" :value="k">{{ k }}</option>
        </select>
        <select v-model="filterFak" class="kkn-select">
          <option value="">Semua Fakultas</option>
          <option v-for="f in fakOptions" :key="f" :value="f">{{ f }}</option>
        </select>
      </div>

      <div class="kkn-meta">
        <span v-if="matches">{{ matches.length }} hasil</span>
        <span v-else>&nbsp;</span>
        <span v-if="!loading">{{ students.length }} mahasiswa</span>
      </div>

      <!-- states -->
      <div v-if="loading" class="kkn-status">Memuat data…</div>

      <div v-else-if="errorMsg" class="kkn-card kkn-error kkn-status">{{ errorMsg }}</div>

      <template v-else>
        <div v-if="matches === null" class="kkn-status">
          Ketik nama atau NPM Anda untuk melihat kelompok, DPL, dan lokasi KKN.
        </div>

        <div v-else-if="!matches.length" class="kkn-status">
          Tidak ditemukan. Periksa ejaan nama / NPM Anda, atau coba bagian nama saja.
        </div>

        <template v-else>
          <div v-for="s in matches.slice(0, MAX_RESULTS)" :key="s.npm" class="kkn-card">
            <h4>
              {{ s.nama }}
              <span class="kkn-badge">Kelompok {{ s.kel || '-' }}</span>
            </h4>
            <div class="kkn-grid">
              <div><span class="lbl">NPM:</span> {{ s.npm }}</div>
              <div><span class="lbl">Prodi:</span> {{ s.prodi }}</div>
              <div><span class="lbl">Lokasi:</span> {{ s.kab }}, {{ s.kec }}<template v-if="s.desa">, {{ s.desa }}</template></div>
              <div><span class="lbl">Fakultas:</span> {{ s.fak }}</div>
              <div class="kkn-full"><span class="lbl">DPL:</span> {{ s.dpl }}</div>
            </div>
          </div>
          <div v-if="matches.length > MAX_RESULTS" class="kkn-status">
            Menampilkan {{ MAX_RESULTS }} dari {{ matches.length }} — pertajam pencarian Anda.
          </div>
        </template>
      </template>

      <div class="kkn-hint">
        Gunakan pencarian untuk mengetahui kelompok, DPL, dan lokasi KKN Anda.
      </div>
    </div>
  </div>
</template>

<style scoped>
.kkn-page{max-width:720px;margin:0 auto;padding:24px 16px;font-family:inherit;color:#1b1b1b}
.kkn-box{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:20px;box-shadow:0 2px 10px rgba(0,0,0,.06)}
.kkn-title{margin:0 0 4px;font-size:1.35rem;text-align:center}
.kkn-sub{margin:0 0 16px;text-align:center;color:#64748b;font-size:.9rem}
.kkn-tabs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:14px}
.kkn-tab{font-size:.82rem;padding:6px 14px;border:1px solid #cbd5e1;border-radius:99px;cursor:pointer;color:#475569;background:#f8fafc}
.kkn-tab.is-active{background:#2d6a4f;border-color:#2d6a4f;color:#fff}
.kkn-input,.kkn-select{width:100%;box-sizing:border-box;padding:11px 14px;border:1px solid #cbd5e1;border-radius:8px;font-size:1rem;margin-bottom:10px;background:#f8fafc}
.kkn-input:focus,.kkn-select:focus{outline:2px solid #2d6a4f;border-color:#2d6a4f}
.kkn-row{display:flex;gap:10px;flex-wrap:wrap}
.kkn-row>*{flex:1;min-width:150px}
.kkn-meta{display:flex;justify-content:space-between;color:#64748b;font-size:.85rem;margin:6px 2px 12px}
.kkn-card{border:1px solid #e2e8f0;border-left:5px solid #2d6a4f;border-radius:10px;padding:14px 16px;margin-bottom:12px;background:#f8fafc}
.kkn-card h4{margin:0 0 6px;font-size:1.08rem}
.kkn-badge{display:inline-block;background:#2d6a4f;color:#fff;font-size:.75rem;padding:2px 10px;border-radius:99px;margin-left:8px;vertical-align:middle}
.kkn-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px 16px;font-size:.93rem}
.kkn-grid .lbl{color:#64748b}
.kkn-full{grid-column:1/-1}
.kkn-status{text-align:center;padding:18px;color:#64748b}
.kkn-error{border-left-color:#dc2626;background:#fef2f2}
.kkn-hint{font-size:.78rem;color:#94a3b8;text-align:center;margin-top:10px}
@media(max-width:480px){.kkn-grid{grid-template-columns:1fr}}
</style>
