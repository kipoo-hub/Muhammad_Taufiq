import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', updateMousePosition);
    
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return (
    <>
      {/* Background glow effect that follows cursor */}
      <div 
        className="cursor-glow-effect"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      ></div>
      
      <div className="container">
        {/* Navigation */}
        <nav className="navbar animate-fade-in">
          <div className="navbar-brand">
            Muhammad Taufiq<span>.</span>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#projects">Work</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#experience">Experience</a></li>
          </ul>
        </nav>

        {/* Hero Section */}
        <section id="home" className="hero">
          <div className="hero-content animate-fade-in delay-100">
            <span className="hero-subtitle">Code meets Aesthetics</span>
            <h1>
              Crafting Digital <br />
              <span className="text-gradient">Experiences</span> Where <br />
              Logic Meets <span className="text-accent">Aesthetics.</span>
            </h1>
            <p className="hero-description">
              Nama saya Muhammad Taufiq. Sebagai pengembang Full-stack dan desainer produk, misi saya adalah menyederhanakan teknologi melalui desain yang intuitif dan kode yang solid. Saya percaya bahwa produk terbaik lahir dari kombinasi logika yang presisi dan estetika yang bermakna.
            </p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">Lihat Proyek Saya</a>
              <a href="/CV_Muhammad_Taufiq.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Buka CV (PDF)</a>
            </div>
          </div>
          <div className="hero-image-wrapper animate-fade-in delay-200">
            <div className="hero-image-bg"></div>
            <img src="/profile.png" alt="Muhammad Taufiq" className="hero-image" />
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects">
          <h2 className="animate-fade-in delay-200">Selected <span className="text-accent">Works</span></h2>
          <div className="projects-grid animate-fade-in delay-300">

            {/* Project 1 */}
            <div className="project-card">
              <a href="https://www.figma.com/proto/0ZM5GJDfORE4lkuSE2RSye/BetterDay?node-id=0-1" target="_blank" rel="noopener noreferrer">
                <div className="project-img-wrapper">
                  <img src="/betterdays_app.png" alt="BetterDays Smart Farming" className="project-img" />
                </div>
              </a>
              <div className="project-content">
                <h3 className="project-title">
                  <a href="https://www.figma.com/proto/0ZM5GJDfORE4lkuSE2RSye/BetterDay?node-id=0-1" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    BetterDays
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                </h3>
                <p className="project-desc">Aplikasi Smart Farming dengan integrasi IoT untuk memantau status tanaman, suhu, dan kelembapan secara real-time.</p>
                <div className="tech-stack">
                  <span className="tech-badge">Laravel</span>
                  <span className="tech-badge">React</span>
                  <span className="tech-badge">IoT</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card">
              <div className="project-img-wrapper">
                <img src="/mata_cantik_travel.png" alt="Mata Cantik Travel" className="project-img" />
              </div>
              <div className="project-content">
                <h3 className="project-title">Mata Cantik Travel</h3>
                <p className="project-desc">Platform pemesanan travel wisata yang menawarkan pengalaman UI/UX premium dengan tampilan dark mode untuk memanjakan visual.</p>
                <div className="tech-stack">
                  <span className="tech-badge">React</span>
                  <span className="tech-badge">Tailwind</span>
                  <span className="tech-badge">Node.js</span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card">
              <a href="https://totok-punggung-r88e.vercel.app/" target="_blank" rel="noopener noreferrer">
                <div className="project-img-wrapper">
                  <img src="/Totok_Punggung.png" alt="Totok Punggung Booking" className="project-img" />
                </div>
              </a>
              <div className="project-content">
                <h3 className="project-title">
                  <a href="https://totok-punggung-r88e.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    Totok Punggung Booking
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                </h3>
                <p className="project-desc">Aplikasi web pemesanan jadwal terapi profesional dengan antarmuka yang bersih dan mudah digunakan.</p>
                <div className="tech-stack">
                  <span className="tech-badge">React</span>
                  <span className="tech-badge">Tailwind CSS</span>
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="project-card">
              <a href="https://pengaduan-guest.alwaysdata.net/" target="_blank" rel="noopener noreferrer">
                <div className="project-img-wrapper">
                  <img src="/Pengaduan.png" alt="Pengaduan Rakyat" className="project-img" />
                </div>
              </a>
              <div className="project-content">
                <h3 className="project-title">
                  <a href="https://pengaduan-guest.alwaysdata.net/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    Website Pengaduan Rakyat
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                </h3>
                <p className="project-desc">Platform layanan aspirasi dan pengaduan online bagi masyarakat untuk melaporkan permasalahan secara transparan.</p>
                <div className="tech-stack">
                  <span className="tech-badge">Laravel</span>
                  <span className="tech-badge">MySQL</span>
                  <span className="tech-badge">Bootstrap</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Skills Section */}
        <section id="skills">
          <h2 className="animate-fade-in">Technical <span className="text-accent">Arsenal</span></h2>
          <div className="skills-container animate-fade-in delay-100">

            <div className="skill-category">
              <h3 className="skill-category-title">
                <span>&#128187;</span> Web Development
              </h3>
              <div className="skill-item">
                <div className="skill-info"><span>React.js</span> <span>90%</span></div>
                <div className="progress-bar"><div className="progress" style={{ width: '90%' }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-info"><span>Laravel</span> <span>85%</span></div>
                <div className="progress-bar"><div className="progress" style={{ width: '85%' }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-info"><span>HTML/CSS/JS</span> <span>95%</span></div>
                <div className="progress-bar"><div className="progress" style={{ width: '95%' }}></div></div>
              </div>
            </div>

            <div className="skill-category">
              <h3 className="skill-category-title">
                <span>&#128241;</span> Mobile & UI/UX
              </h3>
              <div className="skill-item">
                <div className="skill-info"><span>Kotlin</span> <span>80%</span></div>
                <div className="progress-bar"><div className="progress" style={{ width: '80%' }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-info"><span>Figma / UI Design</span> <span>90%</span></div>
                <div className="progress-bar"><div className="progress" style={{ width: '90%' }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-info"><span>Wireframing & Prototyping</span> <span>85%</span></div>
                <div className="progress-bar"><div className="progress" style={{ width: '85%' }}></div></div>
              </div>
            </div>

          </div>
        </section>

        {/* Experience Section */}
        <section id="experience">
          <h2 className="animate-fade-in">Organization & <span className="text-accent">Leadership</span></h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            <div className="org-card animate-fade-in delay-100">
              <div className="org-header">
                <div>
                  <div className="org-role">Anggota Inti & Pengurus</div>
                  <div className="org-name">KM PCR-ROHIL</div>
                </div>
                <div className="org-period">2024 - Sekarang</div>
              </div>
              <div className="org-desc">
                <p>Aktif dalam organisasi mahasiswa KM PCR-ROHIL dengan fokus pada pengembangan komunitas dan manajemen acara.</p>
                <ul>
                  <li>Memimpin dan mengkoordinasikan tim untuk berbagai acara dan proyek mahasiswa.</li>
                  <li>Meningkatkan kemampuan komunikasi, problem-solving, dan kepemimpinan.</li>
                  <li>Berkolaborasi lintas divisi untuk mencapai tujuan strategis organisasi.</li>
                </ul>
              </div>
            </div>

            <div className="org-card animate-fade-in delay-200">
              <div className="org-header">
                <div>
                  <div className="org-role">Pengurus Divisi Ta'lim</div>
                  <div className="org-name">Organisasi Santri Dar El Hikmah</div>
                </div>
                <div className="org-period">Masa Bakti 2022 - 2023</div>
              </div>
              <div className="org-desc">
                <p>Bertanggung jawab dalam pengelolaan dan pelaksanaan kegiatan keagamaan serta kajian santri di lingkungan pondok pesantren.</p>
                <ul>
                  <li>Menyelenggarakan program pengajian rutin dan pembinaan spiritual.</li>
                  <li>Menjalankan fungsi koordinasi untuk memastikan seluruh kegiatan edukasi agama berjalan optimal.</li>
                </ul>
              </div>
            </div>

            <div className="org-card animate-fade-in delay-300">
              <div className="org-header">
                <div>
                  <div className="org-role">Ketua 3</div>
                  <div className="org-name">Ikatan Pengurus Muhadharah - Ponpes Dar El Hikmah</div>
                </div>
                <div className="org-period">Masa Bakti 2021 - 2022</div>
              </div>
              <div className="org-desc">
                <p>Mengemban amanah sebagai Ketua 3 dalam ikatan pengurus kegiatan latihan berpidato (Muhadharah).</p>
                <ul>
                  <li>Membina dan mengembangkan kemampuan berbicara di depan umum (public speaking) para santri.</li>
                  <li>Mengevaluasi dan menyusun strategi pelaksanaan program kerja agar berjalan efektif.</li>
                </ul>
              </div>
            </div>

          </div>
        </section>

      </div>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Muhammad Taufiq. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;
