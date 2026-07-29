import { useState, useEffect } from 'react'

const HERO_IMG = 'https://images.unsplash.com/photo-1602629726749-61bfe80aadca?w=1600&h=900&fit=crop&auto=format'
const CRAFT_IMG = 'https://images.unsplash.com/photo-1779031242456-c2ca2458e8c3?w=800&h=600&fit=crop&auto=format'
const WORKSHOP_IMG = 'https://images.unsplash.com/photo-1685022515887-c2a10c137162?w=800&h=600&fit=crop&auto=format'
const FRAME_IMG = 'https://images.unsplash.com/photo-1520554704788-a6a2e7854290?w=800&h=600&fit=crop&auto=format'
const WINDOW_IMG = 'https://images.unsplash.com/photo-1780039584182-917b8b4ae4f9?w=500&h=380&fit=crop&auto=format'
const DOOR_IMG = 'https://images.unsplash.com/photo-1603673298820-40d77252226d?w=500&h=380&fit=crop&auto=format'
const DOOR2_IMG = 'https://images.unsplash.com/photo-1537199322506-85bfd51c0601?w=500&h=380&fit=crop&auto=format'
const CARVING_IMG = 'https://images.unsplash.com/photo-1763771075090-277841e5b603?w=500&h=380&fit=crop&auto=format'

const NAV_LINKS = ['Beranda', 'Produk', 'Tentang', 'Layanan', 'Kontak']
const SECTION_IDS = ['beranda', 'produk', 'tentang', 'layanan', 'kontak']

const PRODUCTS = [
  {
    cat: 'Kusen',
    name: 'Kusen Pintu Manglid',
    material: 'Kayu Manglid Solid',
    desc: 'Kusen pintu dari kayu manglid pilihan — ringan, kuat, serat halus, tidak mudah menyusut. Ukuran standar maupun custom tersedia.',
    img: FRAME_IMG,
    badge: 'Terlaris',
  },
  {
    cat: 'Kusen',
    name: 'Kusen Jendela Mahoni',
    material: 'Kayu Mahoni Solid',
    desc: 'Kusen jendela mahoni presisi, cocok untuk rumah modern dan tradisional. Tahan cuaca, finishing cat atau natural sesuai pesanan.',
    img: WINDOW_IMG,
    badge: 'Custom',
  },
  {
    cat: 'Daun Pintu',
    name: 'Daun Pintu Jati',
    material: 'Kayu Jati Grade A',
    desc: 'Daun pintu solid kayu jati kelas A. Tahan rayap alami, awet puluhan tahun. Motif polos, panel, dan ukiran tersedia.',
    img: DOOR_IMG,
    badge: 'Premium',
  },
  {
    cat: 'Daun Pintu',
    name: 'Daun Pintu Manglid',
    material: 'Kayu Manglid Solid',
    desc: 'Daun pintu manglid — pilihan utama pengrajin Garut. Ringan namun kokoh, serat lurus indah, finishing politur atau cat duco.',
    img: DOOR2_IMG,
    badge: 'Terlaris',
  },
  {
    cat: 'Jendela',
    name: 'Daun Jendela Suren',
    material: 'Kayu Suren Solid',
    desc: 'Daun jendela kayu suren — ekonomis berkualitas. Tersedia model krepyak, kaca, dan kombinasi. Finishing HPL atau cat.',
    img: 'https://images.unsplash.com/photo-1772488572329-f4c7ac3f2bf2?w=500&h=380&fit=crop&auto=format',
    badge: 'Tersedia',
  },
  {
    cat: 'Lemari',
    name: 'Lemari Pakaian Mahoni',
    material: 'Kayu Mahoni Solid',
    desc: 'Lemari pakaian 2–4 pintu dari mahoni solid. Desain minimalis atau klasik, engsel soft-close, cermin dalam. Ukuran custom.',
    img: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=500&h=380&fit=crop&auto=format',
    badge: 'Custom',
  },
  {
    cat: 'Meja',
    name: 'Meja Kayu Jati',
    material: 'Kayu Jati Solid',
    desc: 'Meja kayu jati solid untuk ruang makan atau ruang tamu. Kokoh, tahan lama, finishing natural minyak atau politur.',
    img: 'https://images.unsplash.com/photo-1560184897-67f4a3f9a7fa?w=500&h=380&fit=crop&auto=format',
    badge: 'Tersedia',
  },
  {
    cat: 'Custom',
    name: 'Produk Custom Pesanan',
    material: 'Manglid · Jati · Mahoni · Suren',
    desc: 'Terima pesanan custom sesuai gambar atau sketsa Anda. Ukuran, model, dan finishing bebas pilih. Dikerjakan oleh pengrajin berpengalaman.',
    img: CARVING_IMG,
    badge: 'Custom',
  },
]

const WOOD_TYPES = [
  { name: 'Kayu Manglid', desc: 'Ringan, kuat, serat halus. Pilihan utama untuk kusen dan daun pintu di wilayah Jawa Barat.', icon: '🌿' },
  { name: 'Kayu Jati', desc: 'Raja kayu Indonesia. Tahan rayap alami, awet puluhan tahun, nilai estetika tinggi.', icon: '👑' },
  { name: 'Kayu Mahoni', desc: 'Serat merah indah, mudah dikerjakan, cocok untuk lemari, kusen, dan meja berkualitas.', icon: '🪵' },
  { name: 'Kayu Suren', desc: 'Pilihan ekonomis namun solid. Ideal untuk jendela, daun pintu, dan furnitur fungsional.', icon: '🌳' },
]

const SERVICES = [
  { num: '01', title: 'Kusen & Daun Pintu', desc: 'Produksi kusen pintu dan jendela serta daun pintu solid dari kayu manglid, jati, mahoni, dan suren. Ukuran standar dan custom.' },
  { num: '02', title: 'Lemari & Meja Custom', desc: 'Lemari pakaian, lemari hias, dan meja kayu solid sesuai pesanan. Kirim ukuran dan referensi desain, kami kerjakan.' },
  { num: '03', title: 'Pengiriman Jawa Barat', desc: 'Melayani pengiriman ke seluruh Provinsi Jawa Barat. Garut, Bandung, Tasikmalaya, Cianjur, dan sekitarnya.' },
  { num: '04', title: 'Finishing & Cat', desc: 'Finishing politur natural, cat duco, HPL, atau waterbased sesuai permintaan. Hasil rapi dan tahan lama.' },
]

const STATS = [
  { number: '10+', label: 'Tahun Pengalaman' },
  { number: '500+', label: 'Produk Terjual' },
  { number: '4', label: 'Jenis Kayu Pilihan' },
  { number: '100%', label: 'Dikerjakan Tangan' },
]

const TESTIMONIALS = [
  {
    name: 'H. Asep Kurniawan',
    role: 'Kontraktor Bangunan',
    loc: 'Garut',
    text: 'Sudah beberapa proyek kami gunakan kusen dan daun pintu dari Sahdam Jaya. Kualitas kayu manglid-nya konsisten, ukuran presisi, dan harga bersaing. Rekanan terpercaya.',
  },
  {
    name: 'Ibu Sari Dewi',
    role: 'Pemilik Rumah',
    loc: 'Tarogong Kidul, Garut',
    text: 'Pesan lemari dan meja custom untuk rumah baru. Hasilnya sangat memuaskan — kayu mahoninya bagus, finishing rapi, dan pengiriman tepat waktu.',
  },
  {
    name: 'Pak Dede Sopandi',
    role: 'Tukang Bangunan',
    loc: 'Bandung',
    text: 'Langganan beli kusen jendela suren untuk proyek perumahan. Stok selalu ada, potongan rapi, dan harganya terjangkau. Pasti balik lagi.',
  },
]

const CATS = ['Semua', 'Kusen', 'Daun Pintu', 'Jendela', 'Lemari', 'Meja', 'Custom']

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('beranda')
  const [activeCat, setActiveCat] = useState('Semua')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
    setActiveSection(id)
  }

  const filtered = activeCat === 'Semua' ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeCat)

  return (
    <div style={{ fontFamily: "'Barlow', sans-serif" }} className="bg-[#f5f0e8] text-[#1c1408] overflow-x-hidden">

      {/* ── NAVBAR ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#f5f0e8]/97 backdrop-blur-md shadow-sm shadow-black/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('beranda')}>
            <div className="relative w-11 h-11 flex-shrink-0">
              <div className="absolute inset-0 bg-[#1c1408]" style={{ clipPath: 'polygon(0 0, 80% 0, 100% 20%, 100% 100%, 20% 100%, 0 80%)' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[#c49a3c] font-black text-base tracking-tight leading-none">SJ</span>
              </div>
            </div>
            <div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[#1c1408] font-black text-[22px] tracking-widest leading-none uppercase">SAHDAM JAYA</div>
              <div className="text-[#c49a3c] text-[9px] tracking-[0.28em] uppercase font-bold leading-none mt-0.5">Material Kayu · Garut, Jawa Barat</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link, i) => (
              <button key={link} onClick={() => scrollTo(SECTION_IDS[i])}
                className={`text-[11px] font-bold tracking-[0.15em] uppercase transition-colors duration-200 hover:text-[#c49a3c] ${activeSection === SECTION_IDS[i] ? 'text-[#c49a3c]' : 'text-[#6b5a3a]'}`}>
                {link}
              </button>
            ))}
          </div>

          <button onClick={() => scrollTo('kontak')}
            className="hidden md:block bg-[#1c1408] hover:bg-[#2e2210] text-[#f5f0e8] font-black text-[11px] px-5 py-2.5 uppercase tracking-[0.15em] transition-colors duration-200"
            style={{ clipPath: 'polygon(0 0, 90% 0, 100% 22%, 100% 100%, 10% 100%, 0 78%)' }}>
            Hubungi Kami
          </button>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 flex flex-col gap-1.5">
            <span className={`block w-6 h-0.5 bg-[#1c1408] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#1c1408] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#1c1408] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        <div className={`md:hidden bg-[#f5f0e8] border-t border-[#ddd4c0] overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-96' : 'max-h-0'}`}>
          <div className="px-5 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((link, i) => (
              <button key={link} onClick={() => scrollTo(SECTION_IDS[i])} className="text-left text-[#6b5a3a] hover:text-[#c49a3c] font-bold uppercase tracking-wider text-sm transition-colors">{link}</button>
            ))}
            <button onClick={() => scrollTo('kontak')} className="bg-[#1c1408] text-[#f5f0e8] font-black py-3 uppercase tracking-wider text-sm mt-2">Hubungi Kami</button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="beranda" className="relative min-h-screen flex items-end overflow-hidden bg-[#1c1408]">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Pengrajin kayu Sahdam Jaya Garut" className="w-full h-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c1408] via-[#1c1408]/50 to-[#1c1408]/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c1408]/80 via-transparent to-transparent" />
        </div>

        {/* floating label top right */}
        <div className="absolute top-28 right-6 md:right-12 z-10 text-right hidden md:block">
          <div className="text-[#c49a3c]/60 text-[10px] font-bold uppercase tracking-[0.3em] mb-1">Melayani Seluruh</div>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[#f5f0e8]/80 text-2xl font-black uppercase tracking-wider">Jawa Barat</div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 pb-0">
          <div className="max-w-3xl pb-20 pt-32">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-px bg-[#c49a3c]" />
              <span className="text-[#c49a3c] text-[10px] font-bold uppercase tracking-[0.35em]">Pengrajin Kayu · Tarogong Kidul, Garut</span>
            </div>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[72px] md:text-[100px] font-black uppercase leading-none mb-5 text-[#f5f0e8]">
              KUSEN,<br />
              <span className="text-[#c49a3c]">PINTU</span> &amp;<br />
              MEBEL KAYU
            </h1>
            <p className="text-[#b8a888] text-lg leading-relaxed mb-3 max-w-xl">
              Sahdam Jaya Material — spesialis kusen, daun pintu, jendela, lemari, dan meja kayu solid. Dikerjakan tangan dari kayu manglid, jati, mahoni, dan suren pilihan.
            </p>
            <p className="text-[#6b5a3a] text-sm mb-10 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c49a3c] inline-block" />
              Jl. Proklamasi No.154A, Jayaraga, Tarogong Kidul — Garut 44151
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => scrollTo('produk')}
                className="bg-[#c49a3c] hover:bg-[#d4aa4c] text-[#1c1408] font-black text-sm px-8 py-4 uppercase tracking-widest transition-colors duration-200 flex items-center justify-center gap-3"
                style={{ clipPath: 'polygon(0 0, 93% 0, 100% 22%, 100% 100%, 7% 100%, 0 78%)' }}>
                Lihat Produk
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <a href="https://wa.me/6285352828777" target="_blank" rel="noopener noreferrer"
                className="border-2 border-[#b8a888]/40 hover:border-[#c49a3c] text-[#f5f0e8] hover:text-[#c49a3c] font-bold text-sm px-8 py-4 uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.862L.054 23.5l5.799-1.521A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.853 0-3.587-.5-5.077-1.373l-.364-.215-3.44.902.918-3.354-.236-.38A9.963 9.963 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#c49a3c]">
          <div className="max-w-7xl mx-auto px-5 py-4 grid grid-cols-2 md:grid-cols-4 divide-x divide-[#1c1408]/20">
            {STATS.map((s) => (
              <div key={s.label} className="px-6 py-2 text-center">
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[#1c1408] text-3xl font-black">{s.number}</div>
                <div className="text-[#1c1408]/65 text-[10px] font-bold uppercase tracking-wider leading-tight">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WOOD TYPES ── */}
      <section className="py-16 bg-[#1c1408]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-[#c49a3c]" />
            <span className="text-[#c49a3c] text-[10px] font-bold uppercase tracking-[0.3em]">Bahan Kayu Pilihan</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {WOOD_TYPES.map((w) => (
              <div key={w.name} className="bg-[#261e0e] border border-[#3a2e1a] p-5 hover:border-[#c49a3c]/50 transition-colors duration-200">
                <div className="text-2xl mb-3">{w.icon}</div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[#f5f0e8] text-lg font-bold uppercase mb-2">{w.name}</div>
                <p className="text-[#6b5a3a] text-xs leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section id="produk" className="py-24 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-[#c49a3c]" />
                <span className="text-[#c49a3c] text-[10px] font-bold uppercase tracking-[0.3em]">Produk Kami</span>
              </div>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-5xl md:text-6xl font-black uppercase text-[#1c1408] leading-none">
                KUSEN · PINTU<br />
                <span className="text-[#c49a3c]">JENDELA</span> · LEMARI<br />
                &amp; MEJA
              </h2>
            </div>
            <p className="text-[#8a7550] max-w-xs leading-relaxed text-sm">
              Semua produk dikerjakan langsung oleh pengrajin berpengalaman dari kayu manglid, jati, mahoni, dan suren pilihan.
            </p>
          </div>

          {/* Filter */}
          <div className="flex gap-2 flex-wrap mb-10">
            {CATS.map((c) => (
              <button key={c} onClick={() => setActiveCat(c)}
                className={`text-[11px] font-bold uppercase tracking-wider px-4 py-2 border transition-all duration-200 ${activeCat === c ? 'bg-[#1c1408] text-[#f5f0e8] border-[#1c1408]' : 'bg-transparent text-[#8a7550] border-[#d4c9b0] hover:border-[#c49a3c] hover:text-[#c49a3c]'}`}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((p) => (
              <div key={p.name} className="group bg-white border border-[#e8e0ce] hover:border-[#c49a3c]/60 hover:shadow-lg hover:shadow-[#c49a3c]/10 transition-all duration-300 overflow-hidden cursor-pointer">
                <div className="relative overflow-hidden h-44 bg-[#ede5d4]">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
                  <span className={`absolute top-3 left-3 text-[10px] font-black uppercase tracking-widest px-2 py-1 ${p.badge === 'Premium' ? 'bg-[#1c1408] text-[#c49a3c]' : p.badge === 'Terlaris' ? 'bg-[#c49a3c] text-[#1c1408]' : 'bg-white/90 text-[#8a7550] border border-[#d4c9b0]'}`}>
                    {p.badge}
                  </span>
                  <span className="absolute top-3 right-3 bg-[#1c1408]/70 text-[#c49a3c] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
                    {p.cat}
                  </span>
                </div>
                <div className="p-4">
                  <div className="text-[#c49a3c] text-[9px] font-bold uppercase tracking-widest mb-1">{p.material}</div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-lg font-bold uppercase text-[#1c1408] mb-2 group-hover:text-[#c49a3c] transition-colors leading-tight">
                    {p.name}
                  </h3>
                  <p className="text-[#8a7550] text-xs leading-relaxed">{p.desc}</p>
                  <div className="mt-3 pt-3 border-t border-[#e8e0ce] flex items-center justify-between">
                    <span className="text-[#1c1408] text-xs font-bold uppercase tracking-wide">Tanya Harga →</span>
                    <span className="text-[#c49a3c] text-[10px] font-bold uppercase opacity-0 group-hover:opacity-100 transition-opacity">WA</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a href="https://wa.me/6285352828777" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#1c1408] hover:bg-[#2e2210] text-[#f5f0e8] font-black text-sm px-8 py-4 uppercase tracking-widest transition-colors duration-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.862L.054 23.5l5.799-1.521A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.853 0-3.587-.5-5.077-1.373l-.364-.215-3.44.902.918-3.354-.236-.38A9.963 9.963 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
              Tanyakan Produk via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="tentang" className="py-24 bg-[#1c1408]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px]">
              <div className="absolute top-0 left-0 w-[60%] h-[68%] overflow-hidden" style={{ clipPath: 'polygon(0 0, 94% 0, 100% 6%, 100% 100%, 6% 100%, 0 94%)' }}>
                <img src={WORKSHOP_IMG} alt="Workshop Sahdam Jaya" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#c49a3c]/10" />
              </div>
              <div className="absolute bottom-0 right-0 w-[55%] h-[58%] overflow-hidden" style={{ clipPath: 'polygon(0 0, 94% 0, 100% 6%, 100% 100%, 6% 100%, 0 94%)' }}>
                <img src={CRAFT_IMG} alt="Detail pengerjaan kayu" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-8 left-4 bg-[#c49a3c] p-5 z-10" style={{ clipPath: 'polygon(0 0, 86% 0, 100% 14%, 100% 100%, 14% 100%, 0 86%)' }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[#1c1408] text-4xl font-black leading-none">10+</div>
                <div className="text-[#1c1408]/70 text-[10px] font-black uppercase tracking-widest leading-tight">Tahun<br />Pengalaman</div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-px bg-[#c49a3c]" />
                <span className="text-[#c49a3c] text-[10px] font-bold uppercase tracking-[0.3em]">Tentang Kami</span>
              </div>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-5xl font-black uppercase text-[#f5f0e8] leading-none mb-6">
                PENGRAJIN KAYU<br />
                <span className="text-[#c49a3c]">GARUT</span><br />
                BERPENGALAMAN
              </h2>
              <p className="text-[#b8a888] leading-relaxed mb-4 text-sm">
                Sahdam Jaya Material berlokasi di Jl. Proklamasi No.154A, Jayaraga, Kec. Tarogong Kidul, Kabupaten Garut, Jawa Barat. Kami spesialis dalam produksi kusen, daun pintu, jendela, lemari, dan meja kayu solid.
              </p>
              <p className="text-[#6b5a3a] leading-relaxed mb-8 text-sm">
                Menggunakan bahan kayu berkualitas — manglid, jati, mahoni, dan suren — yang diproses oleh tangan-tangan pengrajin berpengalaman. Melayani pesanan dari seluruh Provinsi Jawa Barat.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {[
                  ['Kayu Lokal Berkualitas', 'Manglid, jati, mahoni, suren'],
                  ['Ukuran Custom', 'Sesuai kebutuhan Anda'],
                  ['Melayani Jawa Barat', 'Garut & sekitarnya'],
                  ['Dikerjakan Tangan', 'Pengrajin berpengalaman'],
                ].map(([title, sub]) => (
                  <div key={title} className="flex gap-3 p-4 bg-[#261e0e] border border-[#3a2e1a]">
                    <div className="w-0.5 flex-shrink-0 bg-[#c49a3c] self-stretch" />
                    <div>
                      <div className="text-[#f5f0e8] text-sm font-semibold">{title}</div>
                      <div className="text-[#6b5a3a] text-xs mt-0.5">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="layanan" className="py-24 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c49a3c]" />
              <span className="text-[#c49a3c] text-[10px] font-bold uppercase tracking-[0.3em]">Layanan</span>
              <div className="w-8 h-px bg-[#c49a3c]" />
            </div>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-5xl md:text-6xl font-black uppercase text-[#1c1408] leading-none">
              APA YANG<br />
              <span className="text-[#c49a3c]">KAMI KERJAKAN</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
            {SERVICES.map((s) => (
              <div key={s.title} className="group bg-white border border-[#e8e0ce] hover:border-[#c49a3c]/50 hover:shadow-md transition-all duration-300 p-8 flex gap-6 items-start">
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-5xl font-black text-[#e8e0ce] group-hover:text-[#c49a3c]/25 transition-colors leading-none flex-shrink-0">{s.num}</div>
                <div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-2xl font-bold uppercase text-[#1c1408] mb-2 group-hover:text-[#c49a3c] transition-colors">{s.title}</h3>
                  <p className="text-[#8a7550] leading-relaxed text-sm">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="relative overflow-hidden bg-[#1c1408] p-10 md:p-14">
            <div className="absolute right-0 top-0 h-full w-2/5 opacity-15">
              <img src={FRAME_IMG} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1c1408] to-transparent" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-4xl md:text-5xl font-black uppercase text-[#f5f0e8] leading-none mb-2">
                  BUTUH KUSEN<br />
                  <span className="text-[#c49a3c]">ATAU PINTU?</span>
                </h3>
                <p className="text-[#6b5a3a] text-sm">Hubungi kami langsung via WhatsApp untuk tanya harga dan ukuran.</p>
              </div>
              <a href="https://wa.me/6285352828777" target="_blank" rel="noopener noreferrer"
                className="flex-shrink-0 bg-[#c49a3c] hover:bg-[#d4aa4c] text-[#1c1408] font-black px-8 py-4 uppercase tracking-widest transition-colors duration-200 text-sm whitespace-nowrap flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.862L.054 23.5l5.799-1.521A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.853 0-3.587-.5-5.077-1.373l-.364-.215-3.44.902.918-3.354-.236-.38A9.963 9.963 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-[#ede5d4]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-8 h-px bg-[#c49a3c]" />
            <span className="text-[#c49a3c] text-[10px] font-bold uppercase tracking-[0.3em]">Kata Pelanggan</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white border border-[#e8e0ce] p-7 flex flex-col gap-5">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="13" height="13" viewBox="0 0 14 14" fill="#c49a3c"><path d="M7 1l1.8 3.6L13 5.4l-3 2.9.7 4.1L7 10.4l-3.7 2 .7-4.1L1 5.4l4.2-.8L7 1z"/></svg>
                  ))}
                </div>
                <p className="text-[#6b5a3a] leading-relaxed text-sm flex-1 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-[#e8e0ce]">
                  <div className="w-10 h-10 bg-[#1c1408] flex items-center justify-center flex-shrink-0" style={{ clipPath: 'polygon(0 0, 80% 0, 100% 20%, 100% 100%, 20% 100%, 0 80%)' }}>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[#c49a3c] font-black text-base">{t.name.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="text-[#1c1408] text-sm font-bold">{t.name}</div>
                    <div className="text-[#8a7550] text-xs">{t.role} · {t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="kontak" className="py-24 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Info */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-px bg-[#c49a3c]" />
                <span className="text-[#c49a3c] text-[10px] font-bold uppercase tracking-[0.3em]">Hubungi Kami</span>
              </div>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-5xl font-black uppercase text-[#1c1408] leading-none mb-6">
                KUNJUNGI ATAU<br />
                <span className="text-[#c49a3c]">HUBUNGI KAMI</span>
              </h2>
              <p className="text-[#8a7550] text-sm leading-relaxed mb-8">
                Kami melayani pembelian langsung, konsultasi ukuran, dan pesanan custom. Datang ke workshop kami atau hubungi via WhatsApp.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  { icon: '📍', label: 'Alamat Workshop', val: 'Jl. Proklamasi No.154A, Jayaraga, Kec. Tarogong Kidul, Kabupaten Garut, Jawa Barat 44151' },
                  { icon: '📱', label: 'Telepon / WhatsApp', val: '0853-5282-8777' },
                  { icon: '🕐', label: 'Jam Operasional', val: 'Selasa–Minggu: 07.00–17.00  (Senin: Tutup)' },
                  { icon: '📍', label: 'Provinsi Layanan', val: 'Jawa Barat — Garut, Bandung, Tasikmalaya, Cianjur, dan sekitarnya' },
                ].map((info) => (
                  <div key={info.label} className="flex gap-4 p-4 bg-white border border-[#e8e0ce] hover:border-[#c49a3c]/40 transition-colors">
                    <span className="text-xl flex-shrink-0 mt-0.5">{info.icon}</span>
                    <div>
                      <div className="text-[#8a7550] text-[10px] font-bold uppercase tracking-wider mb-0.5">{info.label}</div>
                      <div className="text-[#1c1408] text-sm font-medium">{info.val}</div>
                    </div>
                  </div>
                ))}
              </div>

              <a href="https://wa.me/6285352828777" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25d366] hover:bg-[#20bc58] text-white font-black text-sm px-8 py-4 uppercase tracking-widest transition-colors duration-200 w-full justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.862L.054 23.5l5.799-1.521A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.853 0-3.587-.5-5.077-1.373l-.364-.215-3.44.902.918-3.354-.236-.38A9.963 9.963 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                Chat WhatsApp Sekarang — 0853-5282-8777
              </a>
            </div>

            {/* Form */}
            <div className="bg-[#1c1408] p-8">
              <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-2xl font-bold uppercase text-[#f5f0e8] mb-1">Kirim Permintaan</h3>
              <p className="text-[#6b5a3a] text-xs mb-6 uppercase tracking-wider">Kami respon dalam 1×24 jam</p>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#6b5a3a] text-[10px] font-bold uppercase tracking-wider mb-1.5">Nama</label>
                    <input type="text" placeholder="Nama Anda" className="w-full bg-[#261e0e] border border-[#3a2e1a] focus:border-[#c49a3c] text-[#f5f0e8] px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#3a2e1a]" />
                  </div>
                  <div>
                    <label className="block text-[#6b5a3a] text-[10px] font-bold uppercase tracking-wider mb-1.5">No. WA</label>
                    <input type="tel" placeholder="0853-xxxx-xxxx" className="w-full bg-[#261e0e] border border-[#3a2e1a] focus:border-[#c49a3c] text-[#f5f0e8] px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#3a2e1a]" />
                  </div>
                </div>
                <div>
                  <label className="block text-[#6b5a3a] text-[10px] font-bold uppercase tracking-wider mb-1.5">Produk yang Dibutuhkan</label>
                  <select className="w-full bg-[#261e0e] border border-[#3a2e1a] focus:border-[#c49a3c] text-[#f5f0e8] px-4 py-3 text-sm outline-none transition-colors appearance-none">
                    <option value="">Pilih produk...</option>
                    <option>Kusen Pintu</option>
                    <option>Kusen Jendela</option>
                    <option>Daun Pintu</option>
                    <option>Daun Jendela</option>
                    <option>Lemari Pakaian</option>
                    <option>Meja Kayu</option>
                    <option>Custom / Lainnya</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#6b5a3a] text-[10px] font-bold uppercase tracking-wider mb-1.5">Jenis Kayu</label>
                  <select className="w-full bg-[#261e0e] border border-[#3a2e1a] focus:border-[#c49a3c] text-[#f5f0e8] px-4 py-3 text-sm outline-none transition-colors appearance-none">
                    <option value="">Pilih jenis kayu...</option>
                    <option>Kayu Manglid</option>
                    <option>Kayu Jati</option>
                    <option>Kayu Mahoni</option>
                    <option>Kayu Suren</option>
                    <option>Terserah / Rekomendasi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#6b5a3a] text-[10px] font-bold uppercase tracking-wider mb-1.5">Keterangan & Ukuran</label>
                  <textarea rows={4} placeholder="Contoh: Kusen pintu 200×90cm, kayu manglid, finishing cat putih, 3 unit. Lokasi pengiriman: Garut Kota..."
                    className="w-full bg-[#261e0e] border border-[#3a2e1a] focus:border-[#c49a3c] text-[#f5f0e8] px-4 py-3 text-sm outline-none transition-colors resize-none placeholder:text-[#3a2e1a]" />
                </div>
                <button type="submit"
                  className="w-full bg-[#c49a3c] hover:bg-[#d4aa4c] text-[#1c1408] font-black py-4 uppercase tracking-widest transition-colors duration-200 text-sm">
                  Kirim Permintaan
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#1c1408] border-t border-[#3a2e1a]">
        <div className="max-w-7xl mx-auto px-5 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-10 h-10 flex-shrink-0">
                  <div className="absolute inset-0 bg-[#c49a3c]" style={{ clipPath: 'polygon(0 0, 80% 0, 100% 20%, 100% 100%, 20% 100%, 0 80%)' }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[#1c1408] font-black text-base">SJ</span>
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[#f5f0e8] font-black text-xl tracking-widest leading-none">SAHDAM JAYA</div>
                  <div className="text-[#c49a3c] text-[9px] tracking-[0.3em] uppercase font-bold">Material Kayu · Garut</div>
                </div>
              </div>
              <p className="text-[#3a2e1a] text-sm leading-relaxed">
                Spesialis kusen, daun pintu, jendela, lemari, dan meja kayu. Melayani seluruh Jawa Barat sejak lebih dari 10 tahun.
              </p>
            </div>

            <div>
              <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[#f5f0e8] font-bold uppercase tracking-wider mb-4 text-xs">Produk</h4>
              <ul className="space-y-2 text-[#3a2e1a] text-sm">
                {['Kusen Pintu & Jendela', 'Daun Pintu Kayu', 'Daun Jendela', 'Lemari Pakaian', 'Meja Kayu', 'Custom Order'].map((p) => (
                  <li key={p} className="hover:text-[#c49a3c] cursor-pointer transition-colors">{p}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-[#f5f0e8] font-bold uppercase tracking-wider mb-4 text-xs">Lokasi & Kontak</h4>
              <div className="space-y-2 text-[#3a2e1a] text-sm">
                <p>Jl. Proklamasi No.154A, Jayaraga</p>
                <p>Kec. Tarogong Kidul, Kab. Garut</p>
                <p>Jawa Barat 44151</p>
                <p className="text-[#c49a3c] font-bold mt-3">0853-5282-8777</p>
                <p className="text-[#6b5a3a] text-xs">Sel–Min: 07.00–17.00 (Sen: Tutup)</p>
              </div>
            </div>
          </div>

          <div className="border-t border-[#261e0e] pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <p className="text-[#261e0e] text-xs">© 2024 Sahdam Jaya Material. Garut, Jawa Barat.</p>
            <p className="text-[#261e0e] text-xs">Kusen · Pintu · Jendela · Lemari · Meja · Custom</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
