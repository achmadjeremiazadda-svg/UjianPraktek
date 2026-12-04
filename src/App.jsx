import { useEffect, useRef, useState } from "react";
import { CATS, D, IMAGES, R } from "./data.js";
import "../style.css";

const categoryOptions = [["all", "Semua"], ...Object.entries(CATS).map(([id, [label]]) => [id, label])];

function RegionPanel({ region }) {
  return (
    <article className="panel" aria-live="polite">
      <h3>{region.id}</h3>
      <p>{region.d}</p>
      <dl>
        <dt>Budaya unggulan</dt><dd>{region.b}</dd>
        <dt>Kuliner khas</dt><dd>{region.k}</dd>
        <dt>Landmark</dt><dd>{region.l}</dd>
      </dl>
    </article>
  );
}

function App() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [regionId, setRegionId] = useState("Surakarta");
  const [mapRegionId, setMapRegionId] = useState("Surakarta");
  const [selectedItem, setSelectedItem] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef(null);
  const region = R.find((item) => item.id === regionId);
  const mapRegion = R.find((item) => item.id === mapRegionId);
  const filteredItems = D.map((item, index) => ({ item, index })).filter(({ item }) => (
    (category === "all" || item.c === category)
    && item.n.toLowerCase().includes(query.trim().toLowerCase())
  ));

  useEffect(() => {
    if (selectedItem && !dialogRef.current.open) dialogRef.current.showModal();
  }, [selectedItem]);

  useEffect(() => {
    const addRipple = (event) => {
      const button = event.target.closest("button,.btn");
      if (!button || window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;

      const bounds = button.getBoundingClientRect();
      const size = Math.max(bounds.width, bounds.height);
      const ripple = document.createElement("span");
      const x = event.detail === 0 ? bounds.width / 2 : event.clientX - bounds.left;
      const y = event.detail === 0 ? bounds.height / 2 : event.clientY - bounds.top;

      ripple.className = "ripple";
      ripple.setAttribute("aria-hidden", "true");
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
      button.append(ripple);
      window.setTimeout(() => ripple.remove(), 600);
    };

    document.addEventListener("click", addRipple);
    return () => document.removeEventListener("click", addRipple);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <a className="skip" href="#galeri">Lewati ke galeri</a>
      <header className="nav" id="nav">
        <a className="logo" href="#beranda">Jelajah Jateng</a>
        <button
          className="burger"
          type="button"
          aria-label="Buka menu"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          ☰
        </button>
        <nav id="menu" className={menuOpen ? "open" : ""} onClick={(event) => {
          if (event.target.closest("a")) closeMenu();
        }}>
          <a href="#beranda">Beranda</a>
          <a href="#tentang">Tentang</a>
          <a href="#galeri">Galeri Budaya</a>
          <a href="#wilayah">Wilayah</a>
          <a href="#peta">Peta Budaya</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="beranda">
          <div className="hero-text">
            <p className="kicker">Pameran budaya digital</p>
            <h1>Jelajah<br /><span className="out">Jateng</span></h1>
            <p className="tag">Discover the Heritage, Experience the Culture.</p>
            <p>Dari motif batik yang menyimpan doa hingga candi yang berdiri lebih dari seribu tahun, masuki ruang pamer yang mengenalkan sejarah, filosofi, dan rasa Jawa Tengah.</p>
            <a className="btn" href="#galeri">Mulai menjelajah</a>
          </div>
          <div className="hero-art" role="img" aria-label="Pola batik kawung berwarna emas di atas latar cokelat tua" />
        </section>

        <section className="sec" id="tentang">
          <h2>Tentang Pameran</h2>
          <div className="cols">
            <p><strong>Visi budaya.</strong> Menumbuhkan apresiasi generasi muda terhadap warisan Jawa Tengah dengan cara yang menarik, edukatif, dan mudah diakses.</p>
            <p><strong>Konsep pameran.</strong> Lima ruang koleksi: tekstil, seni pertunjukan, musik, warisan sejarah, dan kuliner. Setiap objek punya asal daerah, sejarah, dan makna.</p>
            <p><strong>Pelestarian.</strong> Budaya hidup selama dikenal, dipakai, dan dibanggakan. Pameran ini mengajak pengunjung ikut merawatnya.</p>
          </div>
        </section>

        <section className="sec alt" id="galeri">
          <h2>Galeri Budaya</h2>
          <div className="tools">
            <label className="sr" htmlFor="q">Cari budaya</label>
            <input id="q" type="search" placeholder="Cari budaya, misalnya batik atau soto" value={query} onChange={(event) => setQuery(event.target.value)} />
            <div className="chips" id="chips" role="group" aria-label="Filter kategori">
              {categoryOptions.map(([id, label]) => (
                <button className="chip" type="button" key={id} aria-pressed={category === id} onClick={() => setCategory(id)}>{label}</button>
              ))}
            </div>
          </div>
          <p className="count" aria-live="polite">{filteredItems.length} koleksi ditampilkan</p>
          <div className="grid">
            {filteredItems.length ? filteredItems.map(({ item, index }) => (
              <article className="card" key={item.n}>
                <div className="art" style={{ "--c": CATS[item.c][1] }} role="img" aria-label={`Foto ${item.n}`}>
                  <span className="art-fallback" aria-hidden="true">{item.n[0]}</span>
                  {IMAGES[item.n] && <img src={IMAGES[item.n]} alt={item.n} loading="lazy" onError={(event) => event.currentTarget.remove()} />}
                </div>
                <div className="b">
                  <p className="meta">{CATS[item.c][0]} · {item.r}</p>
                  <h3>{item.n}</h3>
                  <button className="btn" type="button" onClick={() => setSelectedItem(index)}>Explore More</button>
                </div>
              </article>
            )) : <p className="empty">Tidak ada koleksi dengan nama itu. Coba kata lain atau pilih Semua.</p>}
          </div>
        </section>

        <section className="sec" id="wilayah">
          <h2>Jelajahi Wilayah</h2>
          <div className="chips" role="group" aria-label="Pilih wilayah">
            {R.map((item) => (
              <button className="chip" type="button" key={item.id} aria-pressed={item.id === regionId} onClick={() => setRegionId(item.id)}>{item.id}</button>
            ))}
          </div>
          <RegionPanel region={region} />
        </section>

        <section className="sec alt" id="peta">
          <h2>Peta Budaya</h2>
          <div className="mapwrap">
            <svg viewBox="0 0 400 200" id="map" role="group" aria-label="Ilustrasi peta Jawa Tengah dengan penanda wilayah">
              <path className="land" d="M10,120 L40,70 L110,40 L190,40 L260,20 L330,30 L350,60 L340,110 L360,150 L300,175 L200,170 L110,175 L40,165 Z" />
              {R.map((item) => (
                <g
                  className={`pin${item.id === mapRegionId ? " on" : ""}`}
                  key={item.id}
                  tabIndex="0"
                  role="button"
                  aria-label={`Lihat ${item.id}`}
                  onClick={() => setMapRegionId(item.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setMapRegionId(item.id);
                    }
                  }}
                >
                  <circle cx={item.x} cy={item.y} r="6" />
                  <text x={item.x + 10} y={item.y + 3}>{item.id}</text>
                </g>
              ))}
            </svg>
            <RegionPanel region={mapRegion} />
          </div>
          <p className="note">Peta berupa ilustrasi, bukan skala sebenarnya.</p>
        </section>
      </main>

      <footer>
        <div><a className="logo" href="#beranda">Jelajah Jateng</a><p>Discover the Heritage, Experience the Culture.</p></div>
        <nav><a href="#tentang">Tentang Pameran</a><a href="#galeri">Galeri</a><a href="#wilayah">Wilayah</a><a href="#peta">Peta</a></nav>
        <p className="small">Warisan budaya adalah titipan. Mari kenali, hargai, dan lestarikan.<br />© 2026 Jelajah Jateng.</p>
      </footer>

      <dialog ref={dialogRef} aria-labelledby="mt" onClose={() => setSelectedItem(null)} onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close();
      }}>
        <button className="close" type="button" aria-label="Tutup detail" onClick={() => dialogRef.current.close()}>✕</button>
        {selectedItem !== null && (() => {
          const item = D[selectedItem];
          return (
            <>
              <div className="mhead" style={{ "--c": CATS[item.c][1] }}>
                {IMAGES[item.n] && <img src={IMAGES[item.n]} alt={item.n} onError={(event) => event.currentTarget.remove()} />}
                <h3 id="mt">{item.n}</h3>
              </div>
              <div className="mcont">
                <p className="meta">{CATS[item.c][0]} · Asal: {item.r}</p>
                <h4>Sejarah</h4><p>{item.h}</p>
                <h4>Filosofi dan makna</h4><p>{item.p}</p>
                <h4>Karakteristik</h4><p>{item.k}</p>
                <p className="fact">{item.f}</p>
              </div>
            </>
          );
        })()}
      </dialog>
    </>
  );
}

export default App;
