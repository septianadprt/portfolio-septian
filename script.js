const qs = (s, p=document) => p.querySelector(s);
const qsa = (s, p=document) => [...p.querySelectorAll(s)];

window.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const body = document.body;
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motionPaused = motionPreference.matches;
  let motionExplicit = false;
  root.dataset.motion = motionPaused ? 'paused' : 'running';

  const store = { get(k){try{return localStorage.getItem(k)}catch{return null}}, set(k,v){try{localStorage.setItem(k,v)}catch{}} };
  let lang = store.get('portfolio-language') === 'en' ? 'en' : 'id';
  const translations = {"Creative Media": ["Media Kreatif", "Creative Media"], "Home": ["Beranda", "Home"], "About": ["Tentang", "About"], "Journey": ["Perjalanan", "Journey"], "Achievements": ["Prestasi", "Achievements"], "Certificates": ["Sertifikat", "Certificates"], "Contact": ["Kontak", "Contact"], "HELLO, WORLD!": ["HALO, DUNIA!", "HELLO, WORLD!"], "Hi, I'm": ["Halo, saya", "Hi, I'm"], "IT Student": ["Mahasiswa IT", "IT Student"], "Creative Enthusiast": ["Peminat Kreativitas", "Creative Enthusiast"], "Exploring": ["Mengeksplorasi", "Exploring"], "Programming": ["Pemrograman", "Programming"], "Design": ["Desain", "Design"], "Photography": ["Fotografi", "Photography"], "Editing": ["Penyuntingan", "Editing"], "Public Speaking": ["Berbicara di Depan Umum", "Public Speaking"], "Organization": ["Organisasi", "Organization"], "PROFILE / 01": ["PROFIL / 01", "PROFILE / 01"], "01 / ABOUT ME": ["01 / TENTANG SAYA", "01 / ABOUT ME"], "02 / MY JOURNEY": ["02 / PERJALANAN", "02 / MY JOURNEY"], "03 / ACHIEVEMENTS": ["03 / PRESTASI", "03 / ACHIEVEMENTS"], "04 / CERTIFICATES": ["04 / SERTIFIKAT", "04 / CERTIFICATES"], "05 / CONTACT": ["05 / KONTAK", "05 / CONTACT"], "A little about me": ["Sekilas tentang saya", "A little about me"], "Outside of tech": ["Di luar teknologi", "Outside of tech"], "Fishing 🎣": ["Mancing 🎣", "Fishing 🎣"], "Core skills": ["Keahlian utama", "Core skills"], "Quick info": ["Informasi singkat", "Quick info"], "Preview": ["Pratinjau", "Preview"], "Preview PDF": ["Pratinjau PDF", "Preview PDF"], "Download PDF": ["Unduh PDF", "Download PDF"], "Music": ["Musik", "Music"], "Motion": ["Animasi", "Motion"], "Top": ["Atas", "Top"], "BACKGROUND AUDIO": ["MUSIK LATAR", "BACKGROUND AUDIO"], "Septian Adi Pratama. Crafted with glassy UI, 3D motion, and cinematic transitions.": ["Septian Adi Pratama. Dibuat dengan UI glassy, animasi 3D, dan transisi sinematik.", "Septian Adi Pratama. Crafted with glassy UI, 3D motion, and cinematic transitions."], "Memuat pengalaman, sertifikat, dan animasi...": ["Memuat pengalaman, sertifikat, dan animasi...", "Loading experiences, certificates, and animations..."], "Lewati ke konten utama": ["Lewati ke konten utama", "Skip to main content"], "Mahasiswa IT yang tertarik pada dunia teknologi dan kreativitas. Senang belajar, membuat sesuatu, dan mengeksplorasi ide baru melalui organisasi, proyek, media kreatif, dan karya digital.": ["Mahasiswa IT yang tertarik pada dunia teknologi dan kreativitas. Senang belajar, membuat sesuatu, dan mengeksplorasi ide baru melalui organisasi, proyek, media kreatif, dan karya digital.", "An IT student passionate about technology and creativity. I enjoy learning, making things, and exploring new ideas through organizations, projects, creative media, and digital work."], "Kenali saya": ["Kenali saya", "Get to know me"], "Lihat sertifikat": ["Lihat sertifikat", "View certificates"], "2024 — sekarang": ["2024 — sekarang", "2024 — present"], "Teknologi, kreativitas, dan pengalaman nyata": ["Teknologi, kreativitas, dan pengalaman nyata", "Technology, creativity, and real-world experience"], "Belajar. Berkarya. Bertumbuh.": ["Belajar. Berkarya. Bertumbuh.", "Learn. Create. Grow."], "Saya Septian, mahasiswa ISB Atma Luhur. Saya menyukai programming, desain, fotografi, editing, dan eksplorasi ide-ide baru. Saya percaya konsistensi, kreativitas, dan kemauan belajar adalah kunci untuk berkembang.": ["Saya Septian, mahasiswa ISB Atma Luhur. Saya menyukai programming, desain, fotografi, editing, dan eksplorasi ide-ide baru. Saya percaya konsistensi, kreativitas, dan kemauan belajar adalah kunci untuk berkembang.", "I'm Septian, a student at ISB Atma Luhur. I enjoy programming, design, photography, editing, and exploring new ideas. I believe consistency, creativity, and a willingness to learn are essential for growth."], "Bumi terdiri dari 71-72% air yakali gk mancing.": ["Bumi terdiri dari 71-72% air yakali gk mancing.", "Earth is 71–72% water, so how could I not go fishing?"], "Perjalanan pendidikan & pengalaman": ["Perjalanan pendidikan & pengalaman", "Education and experience journey"], "Pendidikan": ["Pendidikan", "Education"], "2024 — Sekarang": ["2024 — Sekarang", "2024 — Present"], "Perguruan Tinggi · Pangkalpinang": ["Perguruan Tinggi · Pangkalpinang", "Higher education · Pangkalpinang"], "Pengalaman": ["Pengalaman", "Experience"], "Wakil Ketua PCFGI Bangka Tengah": ["Wakil Ketua PCFGI Bangka Tengah", "Vice Chair of PCFGI Bangka Tengah"], "Pelatihan Perawatan Sepeda Motor Injeksi (BLK)": ["Pelatihan Perawatan Sepeda Motor Injeksi (BLK)", "Fuel-injected Motorcycle Maintenance Training (BLK)"], "Karya Tulis Ilmiah (KTI)": ["Karya Tulis Ilmiah (KTI)", "Scientific Writing Project (KTI)"], "Sampel OECD (PISA)": ["Sampel OECD (PISA)", "OECD PISA Sample Participant"], "Divisi Media GenRe Bangka Tengah": ["Divisi Media GenRe Bangka Tengah", "GenRe Bangka Tengah Media Division"], "Divisi Media PIK-R Al-Fatih": ["Divisi Media PIK-R Al-Fatih", "PIK-R Al-Fatih Media Division"], "Panitia Pemilihan Duta GenRe Kab. Bangka Tengah": ["Panitia Pemilihan Duta GenRe Kab. Bangka Tengah", "Bangka Tengah GenRe Ambassador Selection Committee"], "Panitia Duta GenRe Bangka Tengah": ["Panitia Duta GenRe Bangka Tengah", "Bangka Tengah GenRe Ambassador Committee"], "Panitia Pameran GenRe PIK-R Al-Fatih": ["Panitia Pameran GenRe PIK-R Al-Fatih", "PIK-R Al-Fatih GenRe Exhibition Committee"], "Kegiatan Hari Anak Sedunia Babel": ["Kegiatan Hari Anak Sedunia Babel", "Bangka Belitung World Children's Day Activity"], "Peserta Video Kreatif HIV/AIDS DIY": ["Peserta Video Kreatif HIV/AIDS DIY", "DIY HIV/AIDS Creative Video Participant"], "Juara 3 Video Kreatif UBB": ["Juara 3 Video Kreatif UBB", "3rd Place, UBB Creative Video"], "Juara 3 Iklan Linimasa GenRe": ["Juara 3 Iklan Linimasa GenRe", "3rd Place, GenRe Timeline Advertisement"], "Prestasi & sorotan karya": ["Prestasi & sorotan karya", "Achievements and highlights"], "Duta GenRe Bangka Tengah": ["Duta GenRe Bangka Tengah", "Bangka Tengah GenRe Ambassador"], "Juara III": ["Juara III", "3rd Place"], "Juara 3": ["Juara 3", "3rd Place"], "Iklan Linimasa GenRe Bangka Tengah": ["Iklan Linimasa GenRe Bangka Tengah", "Bangka Tengah GenRe Timeline Advertisement"], "Video Kreatif CONFEST UBB": ["Video Kreatif CONFEST UBB", "UBB CONFEST Creative Video"], "Karya Tulis Ilmiah": ["Karya Tulis Ilmiah", "Scientific Writing Project"], "Literatur Pengelolaan Sampah Plastik menjadi Produk Kreatif": ["Literatur Pengelolaan Sampah Plastik menjadi Produk Kreatif", "Literature on Processing Plastic Waste into Creative Products"], "Sertifikat pengalaman & prestasi": ["Sertifikat pengalaman & prestasi", "Experience and achievement certificates"], "Lulus pelatihan 240 JP di BLK Komunitas YAPPAM. Data pribadi disamarkan.": ["Lulus pelatihan 240 JP di BLK Komunitas YAPPAM. Data pribadi disamarkan.", "Completed 240 instructional hours at BLK Komunitas YAPPAM. Personal data has been redacted."], "Partisipasi sebagai siswa sampel dalam studi utama OECD PISA 2022 untuk Indonesia.": ["Partisipasi sebagai siswa sampel dalam studi utama OECD PISA 2022 untuk Indonesia.", "Participated as a sampled student in the main OECD PISA 2022 study for Indonesia."], "Menyelesaikan tugas akhir karya tulis ilmiah di MA Al-Muhajirin Koba.": ["Menyelesaikan tugas akhir karya tulis ilmiah di MA Al-Muhajirin Koba.", "Completed a final scientific writing assignment at MA Al-Muhajirin Koba."], "Penghargaan atas kontribusi sebagai anggota tim media PIK-R Al Fatih.": ["Penghargaan atas kontribusi sebagai anggota tim media PIK-R Al Fatih.", "Recognition for contributing as a member of the PIK-R Al Fatih media team."], "Lomba video singkat kreatif CONFEST 8TH Universitas Bangka Belitung.": ["Lomba video singkat kreatif CONFEST 8TH Universitas Bangka Belitung.", "Short creative video competition at the 8th CONFEST, Universitas Bangka Belitung."], "Juara III Iklan Linimasa GenRe": ["Juara III Iklan Linimasa GenRe", "3rd Place, GenRe Timeline Advertisement"], "Prestasi pada lomba iklan linimasa GenRe tingkat Kabupaten Bangka Tengah.": ["Prestasi pada lomba iklan linimasa GenRe tingkat Kabupaten Bangka Tengah.", "Achievement in the Bangka Tengah district GenRe timeline advertisement competition."], "Runner Up 3 Duta GenRe Bangka Tengah": ["Runner Up 3 Duta GenRe Bangka Tengah", "3rd Runner-up, Bangka Tengah GenRe Ambassador"], "Penghargaan atas pencapaian Runner Up III Duta GenRe Kabupaten Bangka Tengah.": ["Penghargaan atas pencapaian Runner Up III Duta GenRe Kabupaten Bangka Tengah.", "Recognition as 3rd Runner-up in the Bangka Tengah GenRe Ambassador selection."], "Mari terhubung": ["Mari terhubung", "Let's connect"], "Siap berkolaborasi": ["Siap berkolaborasi", "Ready to collaborate"], "Terbuka untuk diskusi, kolaborasi proyek, kegiatan organisasi, maupun kesempatan pengembangan diri.": ["Terbuka untuk diskusi, kolaborasi proyek, kegiatan organisasi, maupun kesempatan pengembangan diri.", "Open to discussions, project collaborations, organizational activities, and personal development opportunities."], "Kirim Email": ["Kirim Email", "Send Email"], "Domisili": ["Domisili", "Location"], "Mahasiswa IT": ["Mahasiswa IT", "IT Student"], "Fokus": ["Fokus", "Focus"], "Programming, Design, Media": ["Programming, Design, Media", "Programming, Design, Media"], "Ganti tema": ["Ganti tema", "Toggle theme"], "Buka menu": ["Buka menu", "Open menu"], "Buka pemutar musik": ["Buka pemutar musik", "Open music player"], "Pemutar musik": ["Pemutar musik", "Music player"], "Tutup pemutar": ["Tutup pemutar", "Close music player"], "Putar musik": ["Putar musik", "Play music"], "Posisi musik": ["Posisi musik", "Playback position"], "Jeda animasi": ["Jeda animasi", "Pause animations"], "Kembali ke atas": ["Kembali ke atas", "Back to top"], "Pratinjau sertifikat": ["Pratinjau sertifikat", "Certificate preview"], "Tutup": ["Tutup", "Close"], "Foto Septian Adi Pratama": ["Foto Septian Adi Pratama", "Photo of Septian Adi Pratama"], "Sertifikat BLK Perawatan Sepeda Motor Injeksi 2024": ["Sertifikat BLK Perawatan Sepeda Motor Injeksi 2024", "2024 BLK Fuel-injected Motorcycle Maintenance Certificate"], "Sertifikat Partisipasi OECD PISA 2022": ["Sertifikat Partisipasi OECD PISA 2022", "2022 OECD PISA Participation Certificate"], "Sertifikat Karya Tulis Ilmiah 2024": ["Sertifikat Karya Tulis Ilmiah 2024", "2024 Scientific Writing Certificate"], "Sertifikat penghargaan anggota tim media PIK-R Al Fatih 2023": ["Sertifikat penghargaan anggota tim media PIK-R Al Fatih 2023", "2023 PIK-R Al Fatih Media Team Certificate"], "Sertifikat Juara 3 Lomba Video Singkat Kreatif CONFEST UBB 2021": ["Sertifikat Juara 3 Lomba Video Singkat Kreatif CONFEST UBB 2021", "2021 UBB CONFEST Creative Short Video Third Place Certificate"], "Piagam penghargaan Juara III Iklan Linimasa GenRe Bangka Tengah 2021": ["Piagam penghargaan Juara III Iklan Linimasa GenRe Bangka Tengah 2021", "2021 Bangka Tengah GenRe Timeline Advertisement Third Place Certificate"], "Sertifikat Runner Up III Duta GenRe Bangka Tengah 2024": ["Sertifikat Runner Up III Duta GenRe Bangka Tengah 2024", "2024 Bangka Tengah GenRe Ambassador Third Runner-up Certificate"], "Sertifikat OECD PISA 2022": ["Sertifikat OECD PISA 2022", "2022 OECD PISA Certificate"], "Sertifikat KTI 2024": ["Sertifikat KTI 2024", "2024 Scientific Writing Certificate"], "Sertifikat PIK-R Al-Fatih": ["Sertifikat PIK-R Al-Fatih", "PIK-R Al-Fatih Certificate"], "Sertifikat Juara 3 Video Kreatif UBB": ["Sertifikat Juara 3 Video Kreatif UBB", "UBB Creative Video Third Place Certificate"], "Juara III Iklan Linimasa GenRe 2021": ["Juara III Iklan Linimasa GenRe 2021", "2021 GenRe Timeline Advertisement Third Place"], "Runner Up 3 Duta GenRe 2024": ["Runner Up 3 Duta GenRe 2024", "2024 GenRe Ambassador Third Runner-up"]};
  const tr = (value) => translations[value]?.[lang === 'en' ? 1 : 0] ?? value;
  const msg = (id,en) => lang === 'en' ? en : id;
  const textNodes = [];
  const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode, key = n.nodeValue.trim();
    if (translations[key] && !n.parentElement.closest('script,style,#typed-word,.tool-label')) textNodes.push([n,key,n.nodeValue]);
  }
  const attrs = [];
  qsa('[aria-label],img[alt],.open-lightbox[data-title]').forEach(el => {
    ['aria-label','alt','data-title'].forEach(attr => { const v=el.getAttribute(attr); if(v && translations[v]) attrs.push([el,attr,v]); });
  });
  const langToggle = qs('#lang-toggle');
  const applyLanguage = () => {
    root.lang = lang;
    textNodes.forEach(([n,key,original]) => { n.nodeValue = original.replace(key,tr(key)); });
    attrs.forEach(([el,a,key]) => el.setAttribute(a,tr(key)));
    langToggle.textContent=lang==='id'?'EN':'ID';
    langToggle.setAttribute('aria-label',msg('Switch language to English','Ganti bahasa ke Indonesia'));
    document.title=msg('Septian Adi Pratama | Portofolio Mahasiswa IT','Septian Adi Pratama | IT Student Portfolio');
    qs('#music-toggle .tool-label').textContent=tr('Music');
    qs('.floating-tools a .tool-label').textContent=tr('Top');
    qs('#typed-word').textContent=tr(words[wordIndex]);
    updateMotionLabels(); updateAudioLabels();
    if (lightbox.classList.contains('open') && activeCertificate) { lightboxTitle.textContent=activeCertificate.dataset.title; lightboxImg.alt=activeCertificate.dataset.title; }
  };
  langToggle.addEventListener('click',()=>{lang=lang==='id'?'en':'id';store.set('portfolio-language',lang);applyLanguage();});
  const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
  const desktopEffects = () => finePointer.matches && innerWidth > 760;
  const lowPower = () => !desktopEffects() || navigator.connection?.saveData === true;
  // Loader
  const loader = qs('#site-loader');
  loader.hidden = false;
  setTimeout(() => loader.remove(), 3500);
  const progress = qs('#loader-progress');
  let percent = 0;
  const timer = setInterval(() => {
    percent = Math.min(percent + Math.random() * 20, 100);
    progress.style.width = percent + '%';
    if (percent >= 100) clearInterval(timer);
  }, 120);
  window.addEventListener('load', () => {
    progress.style.width = '100%';
    setTimeout(() => loader.classList.add('is-hidden'), 350);
    setTimeout(() => loader.remove(), 950);
  });

  // Current year
  qs('#year').textContent = new Date().getFullYear();

  // Theme
  const themeToggle = qs('#theme-toggle');
  const savedTheme = store.get('theme');
  if (savedTheme) root.dataset.theme = savedTheme;
  themeToggle?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    store.set('theme', root.dataset.theme);
  });
  if (!root.dataset.theme) root.dataset.theme = 'dark';

  // Floating hamburger
  const menuToggle = qs('#menu-toggle');
  const navLinks = qs('#nav-links');
  const navAnchors = qsa('.nav-links a');
  const closeMenu = () => {
    navLinks.classList.remove('is-open');
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };
  menuToggle?.addEventListener('click', () => {
    const open = !navLinks.classList.contains('is-open');
    navLinks.classList.toggle('is-open', open);
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navAnchors.forEach(a => a.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 1050) closeMenu(); });

  // Active nav / progress
  const sections = qsa('main section[id]');
  const progressBar = qs('#progress');
  const onScroll = () => {
    const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.width = `${Math.max(0, Math.min(1, scrolled)) * 100}%`;
    const marker = window.scrollY + 150;
    let activeId = 'home';
    sections.forEach(sec => {
      if (marker >= sec.offsetTop) activeId = sec.id;
    });
    navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`));
  };
  let scrollQueued=false; document.addEventListener('scroll', () => { if(!scrollQueued){ scrollQueued=true; requestAnimationFrame(()=>{scrollQueued=false;onScroll();}); } }, { passive: true });
  onScroll();

  // Reveal observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });
  qsa('.reveal').forEach(el => observer.observe(el));

  // Typing effect
  const words = ['Programming', 'Design', 'Photography', 'Editing', 'Creative Media'];
  const typedWord = qs('#typed-word');
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;
  const typeLoop = () => {
    if (!typedWord) return;
    if (motionPaused || document.hidden) { setTimeout(typeLoop, 1000); return; }
    const current = tr(words[wordIndex]);
    typedWord.textContent = current.slice(0, charIndex);
    if (!deleting) {
      charIndex++;
      if (charIndex > current.length) {
        deleting = true;
        setTimeout(typeLoop, 1100);
        return;
      }
    } else {
      charIndex--;
      if (charIndex < 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        charIndex = 0;
      }
    }
    setTimeout(typeLoop, deleting ? 45 : 90);
  };
  typeLoop();

  // Tilt cards and portrait 3D
  const tiltTargets = qsa('.tilt-card');
  const tilt = (e, el) => {
    if (motionPaused || window.innerWidth < 761 || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - .5) * 10;
    const rotateX = (.5 - py) * 8;
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
  };
  tiltTargets.forEach(el => {
    el.addEventListener('mousemove', e => tilt(e, el));
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  // Lightbox for certificates
  const lightbox = qs('#lightbox');
  const lightboxImg = qs('#lightbox-image');
  const lightboxTitle = qs('#lightbox-title');
  let activeCertificate=null;
  qsa('.open-lightbox').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCertificate=btn;
      lightboxImg.src = btn.dataset.image;
      lightboxImg.alt = btn.dataset.title || 'Sertifikat';
      lightboxTitle.textContent = btn.dataset.title || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      body.style.overflow = 'hidden';
      qs('#lightbox-close').focus();
    });
  });
  const closeLightbox = () => {
    if (!lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
    lightboxImg.removeAttribute('src');
    activeCertificate?.focus(); activeCertificate=null;
  };
  qs('#lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  // V23 music panel: native media controls + actual Web Audio frequency data.
  const audio=qs('#bg-audio'), musicToggle=qs('#music-toggle'), panel=qs('#music-panel');
  const audioPlay=qs('#audio-play'), seek=qs('#audio-seek'), volume=qs('#audio-volume'), bars=qsa('#music-spectrum i');
  const status=qs('#audio-status');
  let audioCtx, analyser, frequency, vizFrame=null, lastViz=0, audioFailed=false;
  // Spotify's official cross-origin player is loaded only on demand.
  let musicSource='spotify';
  const spotifyPane=qs('#spotify-pane'), ambientPane=qs('#ambient-pane'), spotifyMount=qs('#spotify-embed');
  const spotifyButton=qs('#source-spotify'), ambientButton=qs('#source-ambient');
  function syncSpotify(){
    const active=musicSource==='spotify'&&!panel.hidden;
    if(active&&!spotifyMount.querySelector('iframe')){
      const frame=document.createElement('iframe');
      frame.title='Spotify playlist'; frame.width='100%'; frame.height='352';
      frame.setAttribute('allow','autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture');
      frame.setAttribute('allowfullscreen',''); frame.src=spotifyMount.dataset.url;
      spotifyMount.appendChild(frame);
    }else if(!active){spotifyMount.replaceChildren();}
  }
  function setMusicSource(source){
    musicSource=source;
    if(source==='spotify')audio.pause();
    spotifyPane.hidden=source!=='spotify'; ambientPane.hidden=source!=='ambient';
    spotifyButton.setAttribute('aria-pressed',String(source==='spotify'));
    ambientButton.setAttribute('aria-pressed',String(source==='ambient'));
    syncSpotify(); updateAudioLabels(); syncViz();
  }
  spotifyButton.addEventListener('click',()=>setMusicSource('spotify'));
  ambientButton.addEventListener('click',()=>setMusicSource('ambient'));

  const initialVolume=store.get('portfolio-volume');
  audio.volume=initialVolume!==null && Number.isFinite(Number(initialVolume)) ? Math.max(0,Math.min(1,Number(initialVolume))) : .35;
  volume.value=String(Math.round(audio.volume*100)); qs('#volume-value').textContent=volume.value+'%';
  const timeFmt=t=> Number.isFinite(t)?`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`:'0:00';
  function updateAudioLabels(){
    qs('#music-heading').textContent=musicSource==='spotify'?msg('Playlist Spotify','Spotify playlist'):'Ambient Loop';
    qs('#music-sources').setAttribute('aria-label',msg('Sumber musik','Music source'));
    qs('#spotify-link').textContent=msg('Buka di Spotify ↗','Open in Spotify ↗');
    qs('#spotify-note').textContent=msg('Tekan Play di Spotify. Menutup panel akan menghentikan Spotify.','Press Play in Spotify. Closing the panel stops Spotify.');
    qs('#spotify-limit').textContent=msg('Pemutaran penuh mengikuti akun, perangkat, dan ketersediaan Spotify.','Full playback depends on your account, device and Spotify availability.');
    audioPlay.textContent=audio.paused?'▶':'Ⅱ';
    audioPlay.setAttribute('aria-label',audio.paused?msg('Putar musik','Play music'):msg('Jeda musik','Pause music'));
    musicToggle.setAttribute('aria-label',panel.hidden?msg('Buka pemutar musik','Open music player'):msg('Tutup pemutar musik','Close music player'));
    musicToggle.classList.toggle('is-playing',!audio.paused);
    status.textContent=audioFailed?msg('Musik tidak dapat diputar. Periksa file audio dan coba lagi.','Audio could not play. Check the audio file and try again.'):'';
  }
  function updateTime(){
    qs('#audio-current').textContent=timeFmt(audio.currentTime); qs('#audio-duration').textContent=timeFmt(audio.duration);
    const ready=Number.isFinite(audio.duration)&&audio.duration>0; seek.disabled=!ready;
    if(ready) seek.value=String(audio.currentTime/audio.duration*100);
  }
  ['timeupdate','durationchange','loadedmetadata'].forEach(e=>audio.addEventListener(e,updateTime));
  seek.addEventListener('input',()=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(seek.value)/100*audio.duration;});
  volume.addEventListener('input',()=>{audio.volume=Number(volume.value)/100;qs('#volume-value').textContent=volume.value+'%';store.set('portfolio-volume',String(audio.volume));});
  function initAnalyser(){
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC||audioCtx)return;
    try{audioCtx=new AC(); analyser=audioCtx.createAnalyser(); analyser.fftSize=256; analyser.smoothingTimeConstant=.75;
      const src=audioCtx.createMediaElementSource(audio);src.connect(analyser);analyser.connect(audioCtx.destination);frequency=new Uint8Array(analyser.frequencyBinCount);
    }catch{analyser=null;}
  }
  function viz(t){
    vizFrame=null;
    if(!analyser||audio.paused||motionPaused||document.hidden||panel.hidden)return;
    if(t-lastViz>=(lowPower()?80:33)){ lastViz=t; analyser.getByteFrequencyData(frequency);
      bars.forEach((bar,i)=>{const bin=Math.min(frequency.length-1,Math.floor(Math.pow(i/(bars.length-1),1.8)*(frequency.length-1)));bar.style.transform=`scaleY(${.08+frequency[bin]/255*.92})`;}); }
    vizFrame=requestAnimationFrame(viz);
  }
  function syncViz(){ if(vizFrame!==null)cancelAnimationFrame(vizFrame);vizFrame=null;bars.forEach(b=>b.style.transform='scaleY(.08)');if(analyser&&!audio.paused&&!motionPaused&&!document.hidden&&!panel.hidden)vizFrame=requestAnimationFrame(viz); }
  musicToggle.addEventListener('click',()=>{ panel.hidden=!panel.hidden;musicToggle.setAttribute('aria-expanded',String(!panel.hidden));syncSpotify();updateAudioLabels();syncViz(); });
  qs('#music-close').addEventListener('click',()=>{panel.hidden=true;musicToggle.setAttribute('aria-expanded','false');syncSpotify();updateAudioLabels();syncViz();musicToggle.focus();});
  audioPlay.addEventListener('click',async()=>{try{audioFailed=false;if(audio.paused){initAnalyser();if(audioCtx?.state==='suspended')await audioCtx.resume();await audio.play();}else audio.pause();}catch{audioFailed=true;}updateAudioLabels();syncViz();});
  ['play','pause','ended'].forEach(e=>audio.addEventListener(e,()=>{updateAudioLabels();syncViz();}));
  audio.addEventListener('error',()=>{audioFailed=true;updateAudioLabels();syncViz();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)qs('#music-close').click();});
  updateTime(); updateAudioLabels();

  // Motion toggle
  const motionToggle = qs('#motion-toggle');
  function updateMotionLabels(){
    motionToggle.setAttribute('aria-pressed', String(motionPaused));
    const label = motionPaused ? msg('Aktifkan animasi','Resume animations') : msg('Jeda animasi','Pause animations');
    motionToggle.setAttribute('aria-label', label);
    motionToggle.title = label;
    motionToggle.querySelector('.tool-label').textContent = motionPaused ? msg('Aktifkan','Resume') : tr('Motion');
    motionToggle.querySelector('.tool-icon').textContent = motionPaused ? '▶' : '◌';
  }
  const updateMotion = () => {
    root.dataset.motion = motionPaused ? 'paused' : 'running'; updateMotionLabels();
    if (motionPaused) tiltTargets.forEach(el => el.style.transform = '');
    resetPointer(); if(motionPaused)qs('#section-transition').classList.remove('flash'); syncStars(); syncViz();
  };
  motionToggle?.addEventListener('click', () => {
    motionExplicit = true;
    motionPaused = !motionPaused;
    updateMotion();
  });
  motionPreference.addEventListener('change', e => {
    if (!motionExplicit) { motionPaused = e.matches; updateMotion(); }
  });

  // V23 pointer effects and battery-aware starfield, a single capped animation loop.
  const canvas=qs('#starfield'),ctx=canvas.getContext('2d');
  const trail=qs('#cursor-trail'); const pointer={x:-1000,y:-1000,active:false};
  const dots=Array.from({length:9},()=>{const d=document.createElement('i');trail.append(d);return {el:d,x:0,y:0};});
  const magnetic=qsa('.btn,.icon-btn,.tool-btn');
  let starFrame=null,stars=[],w=0,h=0,last=0,magnet=null;
  const resetMagnet=()=>{if(magnet){magnet.style.removeProperty('--mx');magnet.style.removeProperty('--my');magnet=null;}};
  function resetPointer(){pointer.active=false;trail.classList.remove('active','over-control');resetMagnet();}
  function resizeCanvas(){
    w=innerWidth;h=innerHeight;const dpr=Math.min(devicePixelRatio||1,lowPower()?1:1.5);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0);
    stars=Array.from({length:lowPower()?22:66},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.6+.4,a:Math.random()*.5+.25,s:Math.random()*.35+.08}));
  }
  function paint(move){
    if(!ctx)return;ctx.clearRect(0,0,w,h);
    for(const star of stars){if(move){star.y+=star.s;if(star.y>h+4){star.y=-4;star.x=Math.random()*w;}}
      const dx=pointer.x-star.x,dy=pointer.y-star.y,dist=Math.hypot(dx,dy);const near=move&&pointer.active&&dist<145;
      if(near){star.x+=dx*.012;star.y+=dy*.012;ctx.strokeStyle=`rgba(126,199,255,${(1-dist/145)*.25})`;ctx.beginPath();ctx.moveTo(star.x,star.y);ctx.lineTo(pointer.x,pointer.y);ctx.stroke();}
      ctx.fillStyle=`rgba(126,199,255,${near?.85:star.a})`;ctx.beginPath();ctx.arc(star.x,star.y,near?star.r+1:star.r,0,Math.PI*2);ctx.fill();}
  }
  function draw(t){starFrame=null;if(motionPaused||document.hidden||lowPower())return;
    if(t-last>=32){last=t;paint(true);}
    if(pointer.active){let x=pointer.x,y=pointer.y;dots.forEach((d,i)=>{const speed=i===0?.75:.48;d.x+=(x-d.x)*speed;d.y+=(y-d.y)*speed;d.el.style.transform=`translate3d(${d.x}px,${d.y}px,0) translate(-50%,-50%)`;x=d.x;y=d.y;});}
    starFrame=requestAnimationFrame(draw);
  }
  function syncStars(){if(starFrame!==null)cancelAnimationFrame(starFrame);starFrame=null;paint(false);if(!motionPaused&&!document.hidden&&!lowPower())starFrame=requestAnimationFrame(draw);}
  document.addEventListener('pointermove',e=>{if(motionPaused||lowPower()||e.pointerType!=='mouse')return;
    if(!pointer.active)dots.forEach(d=>{d.x=e.clientX;d.y=e.clientY;});pointer.x=e.clientX;pointer.y=e.clientY;pointer.active=true;trail.classList.add('active');
    trail.classList.toggle('over-control',!!e.target.closest('a,button,input'));
  },{passive:true});
  document.addEventListener('pointerleave',resetPointer);window.addEventListener('blur',resetPointer);
  magnetic.forEach(el=>{el.addEventListener('pointermove',e=>{if(motionPaused||lowPower()||e.pointerType!=='mouse')return;if(magnet!==el)resetMagnet();magnet=el;
    const r=el.getBoundingClientRect();el.style.setProperty('--mx',`${Math.max(-8,Math.min(8,(e.clientX-r.left-r.width/2)*.14))}px`);el.style.setProperty('--my',`${Math.max(-6,Math.min(6,(e.clientY-r.top-r.height/2)*.14))}px`);});el.addEventListener('pointerleave',resetMagnet);});
  // Cinematic entry and navigation without blocking clicks or replacing browser history.
  root.classList.add('v23-ready');
  const curtain=qs('#section-transition');
  qsa('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(motionPaused||document.hidden)return;curtain.classList.remove('flash');void curtain.offsetWidth;curtain.classList.add('flash');}));
  const timelineObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('timeline-seen');timelineObserver.unobserve(entry.target);}}),{threshold:.25});
  qsa('.timeline li').forEach(el=>timelineObserver.observe(el));
  let resizeTimer;
  window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{resetPointer();resizeCanvas();syncStars();},100);});
  document.addEventListener('visibilitychange',()=>{root.classList.toggle('page-hidden',document.hidden);resetPointer();syncStars();syncViz();});
  finePointer.addEventListener('change',()=>{resetPointer();resizeCanvas();syncStars();});
  resizeCanvas();updateMotion();applyLanguage();
});
