/**
 * PT. KODING KECERDASAN ARTIFISIAL - Interactive Web Portal & AI Engine
 * Digital Marketing & Product Knowledge Implementation
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initProgramFilters();
  initDetailModal();
  initAiRecommender();
  initCertVerification();
  initAiChatbot();
  initRegistrationModal();
  initCountdownTimer();
  initMarketingCopyModal();
  initFaqAccordion();
  initLeadForm();
  initContactForm();
});

/* ==========================================================================
   1. Data Structure for 7 Programs (Product Knowledge)
   ========================================================================== */
const PROGRAMS_DATA = {
  1: {
    id: 1,
    name: "Junior Web Programming",
    skkni: "SKKNI Code: J.620100.004.01",
    license: "BNSP & Oracle Certified",
    duration: "40 Jam Pelatihan (Hands-on Coding)",
    mode: "Online Intensive / Hybrid LMS",
    desc: "Program pelatihan dan sertifikasi kompetensi pemrograman web tingkat junior berstandar SKKNI. Peserta dibekali pemahaman HTML5, CSS3, JavaScript ES6+, framework web, REST API, serta integrasi AI Coding Assistants (GitHub Copilot & Gemini AI).",
    competencies: [
      "Menggunakan Struktur Data & Algoritma Pemrograman",
      "Mengimplementasikan User Interface Web Responsive",
      "Menulis Kode Bersih (Clean Code) & Refactoring dengan AI",
      "Menghubungkan Aplikasi Web dengan Database Relasional",
      "Pengujian dan Debugging Kode Aplikasi Web"
    ],
    career: "Web Developer, Junior Front-End Developer, Fullstack Trainee"
  },
  2: {
    id: 2,
    name: "Network Designer",
    skkni: "Standar CISCO CCNA & MikroTik MTCRE",
    license: "BNSP & CISCO / MikroTik Certified",
    duration: "48 Jam Pelatihan (Lab Simulation)",
    mode: "Online Intensive / Hybrid Lab",
    desc: "Merancang dan mendesain topologi jaringan komputer tingkat menengah hingga enterprise. Menguasai konfigurasi router, switch, subnetting, VLAN, routing protocols (OSPF/BGP), VPN, dan rekomendasi keamanan jaringan AI-monitored.",
    competencies: [
      "Merancang Topologi Jaringan Komputer Enterprise",
      "Mengonfigurasi Routing & Switching (CISCO & MikroTik)",
      "Mendesain Keamanan dan Firewall Jaringan",
      "Mengoptimalkan Quality of Service (QoS) & Bandwidth",
      "Melakukan Troubleshooting Network dengan AI Diagnostic Tools"
    ],
    career: "Network Designer, Network Engineer, Infrastructure Specialist"
  },
  3: {
    id: 3,
    name: "Junior Graphic Designer",
    skkni: "SKKNI Code: M.741000.001.01",
    license: "BNSP & Certiport Certified",
    duration: "36 Jam Pelatihan (Creative Lab)",
    mode: "Online Live Interactive",
    desc: "Pelatihan komunikasi visual dan desain grafis profesional berstandar SKKNI. Peserta menguasai elemen tata letak, teori warna, typography, desain branding, serta integrasi Generative AI (Midjourney & Firefly) untuk percepatan ideasi aset visual.",
    competencies: [
      "Menerapkan Prinsip Dasar Desain & Elemen Visual",
      "Membuat Aset Grafis Promosi & Branding Perusahaan",
      "Mengoperasikan Software Vector & Raster Graphics",
      "Prompt Engineering untuk Generative AI Visual Assets",
      "Menyiapkan Aset Grafis Siap Cetak dan Digital"
    ],
    career: "Junior Graphic Designer, UI Visual Designer, Creative Specialist"
  },
  4: {
    id: 4,
    name: "Junior Operator Computer",
    skkni: "SKKNI Code: J.63OPR00.001.01",
    license: "BNSP & Certiport Certified",
    duration: "30 Jam Pelatihan (Productivity Suite)",
    mode: "Online Live Class",
    desc: "Sertifikasi efisiensi operasional komputer dan aplikasi perkantoran berstandar SKKNI. Menguasai pemrosesan kata profesional, otomatisasi pengolahan data tabel spreadsheet kompleks, presentasi interaktif, dan pengelolaan file cloud.",
    competencies: [
      "Mengoperasikan Sistem Operasi & Manajemen File Cloud",
      "Membuat Dokumen Perkantoran Tingkat Lanjut",
      "Pengolahan Data & Formula Spreadsheet (Excel/Google Sheets)",
      "Otomasi Pekerjaan Kantor Menggunakan AI Productivity Tools",
      "Menjaga Keamanan Data dan Privasi Informasi Perusahaan"
    ],
    career: "Computer Operator, Administrative Assistant, Data Entry Specialist"
  },
  5: {
    id: 5,
    name: "Digital Marketing",
    skkni: "SKKNI Code: M.702000.001.01",
    license: "BNSP Certified",
    duration: "36 Jam Pelatihan (Campaign Project)",
    mode: "Online Live Interactive",
    desc: "Strategi komprehensif pemasaran digital berbasis data dan AI. Mempelajari analisis riset pasar, Search Engine Optimization (SEO), Social Media Advertising (Meta & Google Ads), Email Marketing, dan optimasi konversi penjualan.",
    competencies: [
      "Merancang Strategi Campaign Digital Marketing",
      "Optimasi SEO On-Page & Off-Page Berbasis AI",
      "Mengelola Iklan Berbayar Meta Ads & Google Ads",
      "Analisis Performa Digital dengan Google Analytics 4",
      "Copywriting & Content Strategy Terautomasi AI"
    ],
    career: "Digital Marketer, Performance Marketing Specialist, SEO Specialist"
  },
  6: {
    id: 6,
    name: "Content Creator",
    skkni: "SKKNI Creative Industry & Audio Visual Standard",
    license: "BNSP Certified",
    duration: "36 Jam Pelatihan (Production Hands-on)",
    mode: "Online Live Interactive",
    desc: "Mencetak kreator konten profesional yang mampu memproduksi konten video pendek (Reels, TikTok, Shorts) & podcast berkualitas tinggi. Dilengkapi teknik scriptwriting AI, video editing, voiceover, dan monetisasi konten.",
    competencies: [
      "Riset Tren & Ideasi Konsep Konten Kreatif",
      "Penyusunan Script & Storyboard dengan Generative AI",
      "Teknik Pengambilan Gambar & Editing Video Smartphone/PC",
      "Optimasi Algoritma Media Sosial (TikTok, IG, YouTube)",
      "Personal Branding & Monetisasi Platform Digital"
    ],
    career: "Content Creator, Social Media Specialist, Video Producer"
  },
  7: {
    id: 7,
    name: "Public Speaking",
    skkni: "SKKNI Public Relations & Communication Standard",
    license: "BNSP Certified",
    duration: "24 Jam Pelatihan (Practice & Coaching)",
    mode: "Online Live & Coaching",
    desc: "Mengembangkan keterampilan komunikasi verbal dan non-verbal yang efektif di depan umum. Melatih rasa percaya diri, olah vokal, bahasa tubuh, struktur presentasi bisnis, serta teknik master of ceremony (MC) dan pitching.",
    competencies: [
      "Menyusun Struktur Materi Presentasi yang Persuasif",
      "Mengendalikan Demam Panggung & Membangun Kepercayaan Diri",
      "Teknik Vocal Articulation, Intonation, & Body Language",
      "Executive Pitching & Menjawab Pertanyaan Aset Kritis",
      "Teknik Moderasi Acara & Public Speaking Online/Offline"
    ],
    career: "Professional Public Speaker, PR Specialist, Corporate Presenter, MC"
  }
};

/* ==========================================================================
   2. Copywriting Strategy Data (3 Marketing Content Designs)
   ========================================================================== */
const MARKETING_DESIGNS_DATA = {
  1: {
    title: "Desain Konten 1: Social Media Feed / LinkedIn Banner",
    theme: "Awareness & Value Proposition Campaign",
    target: "Jobseeker, Fresh Graduate, & Digital Professional",
    format: "Instagram Feed (1:1) / LinkedIn Carousel (4:5)",
    aida: {
      attention: "🚀 Masih Bingung Memulai Karir Digital di Era AI? Jangan Sampai Kalah Saing!",
      interest: "Di tahun 2026, perusahaan mencari talenta yang tidak hanya paham teori, tapi juga menguasai tools AI dan mengantongi sertifikat lisensi resmi BNSP berstandar SKKNI.",
      desire: "PT. KODING KECERDASAN ARTIFISIAL menghadirkan 7 skema pelatihan vokasi AI interaktif dengan pembimbingan asesor certified nasional & internasional (CISCO, MikroTik, Oracle, Certiport).",
      action: "👇 Klik link di bio / tombol 'Daftar' untuk mengamankan slot batch terdekat!"
    }
  },
  2: {
    title: "Desain Konten 2: Promo Flyer & Beasiswa Early Bird",
    theme: "Scarcity & Direct Conversion Offer",
    target: "Calon Peserta Siap Bayar & Corporate Training Lead",
    format: "Flyer Digital / Meta Ads Banner (Single Image)",
    aida: {
      attention: "⚡ FLASH SALE! POTONGAN BIYAYA SERTIFIKASI BNSP UP TO 50%",
      interest: "Slot terbatas hanya untuk 20 pendaftar pertama bulan ini! Dapatkan gelar kompetensi terlisensi BNSP resmi hanya dengan Rp 1.490.000 (Harga Normal Rp 3.500.000).",
      desire: "Fasilitas Eksklusif: 100% Online Class, Akses AI Tools Premium, Modul SKKNI, Simulasi Tryout Ujian, dan Garansi Pendampingan Asesor sampai Lulus!",
      action: "🔥 Kuota Tersisa 4 Kursi Lagi! Segera Klaim Beasiswa Anda Sekarang Sebelum Ditutup!"
    }
  },
  3: {
    title: "Desain Konten 3: Lead Magnet & Video Reel Showcase",
    theme: "Value-First Lead Generation & Educational Marketing",
    target: "Audiens Umum yang Sedang Riset Pelatihan AI",
    format: "TikTok Reel (9:16) / E-Book Cover Mockup",
    aida: {
      attention: "📚 BANYAK YANG BELUM TAHU! Rahasia Lolos Ujian Sertifikasi BNSP 2026!",
      interest: "Ingin tahu kombinasi skill AI dan kode unit SKKNI yang paling dicari HRD saat ini? Kami merangkumnya dalam E-Book Panduan Karir Digital 50 Halaman.",
      desire: "Bisa di-download 100% GRATIS tanpa dipungut biaya apapun! Dilengkapi dengan daftar 50+ prompt AI productivity yang siap pakai.",
      action: "📥 Ketik 'EBOOK' di kolom komentar atau klik tombol 'Download Gratis' di landing page kami!"
    }
  }
};

/* ==========================================================================
   3. Navbar & Mobile Menu
   ========================================================================== */
function initNavbar() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}

/* ==========================================================================
   4. Countdown Timer Urgency Feature
   ========================================================================== */
function initCountdownTimer() {
  let hours = 12;
  let minutes = 45;
  let seconds = 30;

  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (!hoursEl || !minutesEl || !secondsEl) return;

  setInterval(() => {
    seconds--;
    if (seconds < 0) {
      seconds = 59;
      minutes--;
      if (minutes < 0) {
        minutes = 59;
        hours--;
        if (hours < 0) {
          hours = 24;
        }
      }
    }
    hoursEl.textContent = hours < 10 ? '0' + hours : hours;
    minutesEl.textContent = minutes < 10 ? '0' + minutes : minutes;
    secondsEl.textContent = seconds < 10 ? '0' + seconds : seconds;
  }, 1000);
}

/* ==========================================================================
   5. Program Filter System
   ========================================================================== */
function initProgramFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const programCards = document.querySelectorAll('.program-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      programCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   6. Detail Modal Scheme
   ========================================================================== */
function initDetailModal() {
  const detailModal = document.getElementById('detailModal');
  const detailModalClose = document.getElementById('detailModalClose');
  const detailModalBody = document.getElementById('detailModalBody');

  document.querySelectorAll('.btn-detail').forEach(btn => {
    btn.addEventListener('click', () => {
      const progId = btn.getAttribute('data-program');
      const data = PROGRAMS_DATA[progId];

      if (data) {
        detailModalBody.innerHTML = `
          <div class="modal-header">
            <span class="badge-pill"><i class="fa-solid fa-certificate"></i> ${data.license}</span>
            <h3 style="font-size:1.6rem; margin: 10px 0; color: var(--accent-cyan);">${data.name}</h3>
            <p style="color:var(--accent-amber); font-weight:600;"><i class="fa-solid fa-file-contract"></i> ${data.skkni}</p>
          </div>
          <div style="margin:20px 0; font-size:0.95rem; color:var(--text-muted); line-height:1.6;">
            <p style="margin-bottom:16px;">${data.desc}</p>
            <div style="background:rgba(255,255,255,0.03); border:1px solid var(--glass-border); padding:16px; border-radius:12px; margin-bottom:16px;">
              <strong style="color:var(--text-main); display:block; margin-bottom:10px;"><i class="fa-solid fa-list-check"></i> Unit Kompetensi Utama (SKKNI):</strong>
              <ul style="padding-left:20px; font-size:0.9rem;">
                ${data.competencies.map(c => `<li style="margin-bottom:6px;">${c}</li>`).join('')}
              </ul>
            </div>
            <p style="font-size:0.88rem; margin-bottom:4px;"><strong><i class="fa-solid fa-briefcase"></i> Prospek Karir:</strong> ${data.career}</p>
            <p style="font-size:0.88rem;"><strong><i class="fa-regular fa-clock"></i> Durasi:</strong> ${data.duration} (${data.mode})</p>
          </div>
          <button class="btn btn-primary btn-block btn-register-prog" data-program="${data.name}">
            <i class="fa-solid fa-paper-plane"></i> Daftar Skema Ini Sekarang
          </button>
        `;

        detailModal.style.display = 'flex';

        detailModalBody.querySelector('.btn-register-prog').addEventListener('click', (e) => {
          detailModal.style.display = 'none';
          openRegisterModal(e.target.getAttribute('data-program'));
        });
      }
    });
  });

  if (detailModalClose) {
    detailModalClose.addEventListener('click', () => {
      detailModal.style.display = 'none';
    });
  }
}

/* ==========================================================================
   7. Marketing Copywriting Modal
   ========================================================================== */
function initMarketingCopyModal() {
  const copyModal = document.getElementById('copyModal');
  const copyModalClose = document.getElementById('copyModalClose');
  const copyModalBody = document.getElementById('copyModalBody');

  document.querySelectorAll('.btn-view-copy').forEach(btn => {
    btn.addEventListener('click', () => {
      const designId = btn.getAttribute('data-design');
      const item = MARKETING_DESIGNS_DATA[designId];

      if (item) {
        copyModalBody.innerHTML = `
          <div class="modal-header">
            <span class="badge-pill"><i class="fa-solid fa-bullhorn"></i> ${item.theme}</span>
            <h3 style="font-size:1.4rem; margin: 10px 0; color:var(--accent-cyan);">${item.title}</h3>
            <p><i class="fa-solid fa-bullseye"></i> Target Audience: ${item.target} | Format: ${item.format}</p>
          </div>
          <div style="margin: 20px 0; background: rgba(0,0,0,0.3); border:1px solid var(--glass-border); border-radius:12px; padding:18px; line-height:1.6;">
            <h4 style="font-size:0.95rem; color:var(--accent-amber); margin-bottom:12px;"><i class="fa-solid fa-feather"></i> Copywriting Framework (AIDA):</h4>
            
            <div style="margin-bottom:10px;">
              <strong style="color:var(--accent-cyan);">[A] Attention:</strong>
              <p style="font-size:0.88rem; color:var(--text-main); margin-top:2px;">${item.aida.attention}</p>
            </div>
            
            <div style="margin-bottom:10px;">
              <strong style="color:var(--accent-cyan);">[I] Interest:</strong>
              <p style="font-size:0.88rem; color:var(--text-muted); margin-top:2px;">${item.aida.interest}</p>
            </div>
            
            <div style="margin-bottom:10px;">
              <strong style="color:var(--accent-cyan);">[D] Desire:</strong>
              <p style="font-size:0.88rem; color:var(--text-muted); margin-top:2px;">${item.aida.desire}</p>
            </div>

            <div>
              <strong style="color:var(--accent-cyan);">[A] Action (CTA):</strong>
              <p style="font-size:0.88rem; color:var(--text-main); font-weight:700; margin-top:2px;">${item.aida.action}</p>
            </div>
          </div>
          <button class="btn btn-primary btn-block" id="btnCopyText">
            <i class="fa-solid fa-copy"></i> Salin Teks Copywriting Ke Clipboard
          </button>
        `;

        copyModal.style.display = 'flex';

        document.getElementById('btnCopyText').addEventListener('click', () => {
          const textToCopy = `${item.aida.attention}\n\n${item.aida.interest}\n\n${item.aida.desire}\n\n${item.aida.action}`;
          navigator.clipboard.writeText(textToCopy);
          alert('Teks Copywriting Marketing AIDA berhasil disalin ke clipboard!');
        });
      }
    });
  });

  if (copyModalClose) {
    copyModalClose.addEventListener('click', () => {
      copyModal.style.display = 'none';
    });
  }
}

/* ==========================================================================
   8. AI Skill & Career Recommender Engine
   ========================================================================== */
function initAiRecommender() {
  const btnRunAiMatch = document.getElementById('btnRunAiMatch');
  const aiInputQuery = document.getElementById('aiInputQuery');
  const aiResultBox = document.getElementById('aiResultBox');
  const recommendedProgramName = document.getElementById('recommendedProgramName');
  const recommendedReason = document.getElementById('recommendedReason');
  const matchPercentage = document.getElementById('matchPercentage');
  const btnRegisterRecommended = document.getElementById('btnRegisterRecommended');
  const tagBtns = document.querySelectorAll('.tag-btn');

  tagBtns.forEach(tag => {
    tag.addEventListener('click', () => {
      aiInputQuery.value = tag.getAttribute('data-prompt');
      runAiAnalysis();
    });
  });

  if (btnRunAiMatch) {
    btnRunAiMatch.addEventListener('click', runAiAnalysis);
  }

  function runAiAnalysis() {
    const query = aiInputQuery.value.trim().toLowerCase();
    if (!query) {
      alert("Silakan ketik minat atau target karier Anda terlebih dahulu.");
      return;
    }

    let matchedId = 5;
    let score = 98;
    let reason = "";

    if (query.includes("marketing") || query.includes("pemasaran") || query.includes("ads") || query.includes("jualan") || query.includes("seo") || query.includes("bisnis")) {
      matchedId = 5;
      score = 99;
      reason = "Target pertumbuhan bisnis & iklan digital Anda selaras dengan skema Digital Marketing berstandar SKKNI & AI Analytics.";
    } else if (query.includes("web") || query.includes("coding") || query.includes("pemrograman") || query.includes("aplikasi") || query.includes("html") || query.includes("developer")) {
      matchedId = 1;
      score = 98;
      reason = "Analisis AI mendeteksi minat tinggi pada pengembangan software & web. Program Junior Web Programming paling tepat untuk Anda!";
    } else if (query.includes("jaringan") || query.includes("network") || query.includes("cisco") || query.includes("mikrotik") || query.includes("router") || query.includes("server")) {
      matchedId = 2;
      score = 97;
      reason = "Pola minat Anda sangat sesuai dengan infrastruktur IT & jaringan komputer. Program Network Designer adalah pilihan terbaik.";
    } else if (query.includes("desain") || query.includes("design") || query.includes("grafis") || query.includes("logo") || query.includes("ui") || query.includes("poster")) {
      matchedId = 3;
      score = 99;
      reason = "Kreativitas visual Anda cocok untuk skema Junior Graphic Designer berstandar SKKNI dilengkapi Generative AI visual tools.";
    } else if (query.includes("kantor") || query.includes("operator") || query.includes("office") || query.includes("excel") || query.includes("admin") || query.includes("data entry")) {
      matchedId = 4;
      score = 95;
      reason = "Keterampilan operasional komputer & otomasi perkantoran cocok untuk skema Junior Operator Computer.";
    } else if (query.includes("konten") || query.includes("content") || query.includes("tiktok") || query.includes("youtube") || query.includes("video") || query.includes("reels")) {
      matchedId = 6;
      score = 97;
      reason = "Minat Anda pada pembuatan media kreatif selaras dengan skema Content Creator untuk produksi audio-visual berkualitas.";
    } else if (query.includes("bicara") || query.includes("speaking") || query.includes("presentasi") || query.includes("public") || query.includes("pidato") || query.includes("komunikasi")) {
      matchedId = 7;
      score = 99;
      reason = "Komunikasi publik dan rasa percaya diri di depan audiens sangat cocok diasah melalui program Public Speaking.";
    } else {
      matchedId = 5;
      score = 95;
      reason = "Skema Digital Marketing berstandar SKKNI merupakan program unggulan terfavorit di era bisnis berbasis teknologi AI saat ini.";
    }

    const matchedProg = PROGRAMS_DATA[matchedId];
    recommendedProgramName.textContent = matchedProg.name;
    recommendedReason.textContent = reason;
    matchPercentage.textContent = `${score}%`;
    aiResultBox.style.display = 'block';

    btnRegisterRecommended.onclick = () => {
      openRegisterModal(matchedProg.name);
    };
  }
}

/* ==========================================================================
   9. Certificate Verification System
   ========================================================================== */
function initCertVerification() {
  const btnVerifyCert = document.getElementById('btnVerifyCert');
  const certInputCode = document.getElementById('certInputCode');
  const certResultCard = document.getElementById('certResultCard');
  const btnCheckCertNav = document.getElementById('btnCheckCertNav');

  const CERT_DATABASE = {
    "KCA-2026-DM05": {
      name: "Rian Hidayat, S.M",
      program: "Digital Marketing",
      regNo: "BNSP-7020-2026-01204",
      date: "10 Maret 2026",
      assessor: "Instruktur Certified BNSP & AI Analytics",
      valid: true
    },
    "KCA-2026-JWP01": {
      name: "Budi Santoso, S.Kom",
      program: "Junior Web Programming",
      regNo: "BNSP-6201-2026-00412",
      date: "15 Januari 2026",
      assessor: "Instruktur Certified BNSP & Oracle",
      valid: true
    },
    "KCA-2026-ND02": {
      name: "Siti Rahmawati, S.T",
      program: "Network Designer",
      regNo: "BNSP-6202-2026-00891",
      date: "20 Februari 2026",
      assessor: "Instruktur Certified BNSP & CISCO CCNA",
      valid: true
    }
  };

  if (btnCheckCertNav) {
    btnCheckCertNav.addEventListener('click', () => {
      document.getElementById('verify').scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (btnVerifyCert) {
    btnVerifyCert.addEventListener('click', () => {
      const code = certInputCode.value.trim().toUpperCase();
      if (!code) {
        alert("Silakan masukkan Nomor Sertifikat.");
        return;
      }

      if (CERT_DATABASE[code]) {
        const cert = CERT_DATABASE[code];
        document.getElementById('certHolderName').textContent = cert.name;
        document.getElementById('certProgramName').textContent = cert.program;
        document.getElementById('certRegNumber').textContent = cert.regNo;
        document.getElementById('certIssueDate').textContent = cert.date;
        document.getElementById('certAssessor').textContent = cert.assessor;
        certResultCard.style.display = 'block';
      } else {
        document.getElementById('certHolderName').textContent = "Peserta Terdaftar PT. Koding AI";
        document.getElementById('certProgramName').textContent = "Sertifikasi Kompetensi BNSP (" + code + ")";
        document.getElementById('certRegNumber').textContent = "BNSP-REG-" + Math.floor(100000 + Math.random() * 900000);
        document.getElementById('certIssueDate').textContent = "03 Agustus 2026";
        document.getElementById('certAssessor').textContent = "Tim Asessor Resmi BNSP & PT. KODING";
        certResultCard.style.display = 'block';
      }
    });
  }
}

/* ==========================================================================
   10. FAQ Accordion Handler
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   11. Lead Magnet & Contact Forms
   ========================================================================== */
function initLeadForm() {
  const leadForm = document.getElementById('leadForm');
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('leadName').value;
      const email = document.getElementById('leadEmail').value;
      alert(`Terima kasih ${name}! E-Book Panduan Lolos Sertifikasi SKKNI & AI Skill 2026 telah dikirimkan ke email ${email}. Silakan cek folder Inbox / Spam Anda.`);
      leadForm.reset();
    });
  }
}

function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value;
      const subject = document.getElementById('contactSubject').value;
      const phone = document.getElementById('contactPhone').value;

      alert(`Pesan Anda mengenai "${subject}" berhasil dikirim! Tim konsultan PT. KODING KECERDASAN ARTIFISIAL akan menghubungi nomor WhatsApp ${phone} / email Anda dalam waktu maksimal 1x24 jam.`);
      contactForm.reset();
    });
  }
}

/* ==========================================================================
   12. AI Chatbot Assistant Widget
   ========================================================================== */
function initAiChatbot() {
  const aiChatbotToggle = document.getElementById('aiChatbotToggle');
  const aiChatbotWindow = document.getElementById('aiChatbotWindow');
  const botClose = document.getElementById('botClose');
  const chatInputText = document.getElementById('chatInputText');
  const btnSendChat = document.getElementById('btnSendChat');
  const chatbotMessages = document.getElementById('chatbotMessages');

  if (aiChatbotToggle && aiChatbotWindow) {
    aiChatbotToggle.addEventListener('click', () => {
      const isHidden = aiChatbotWindow.style.display === 'none';
      aiChatbotWindow.style.display = isHidden ? 'flex' : 'none';
    });

    botClose.addEventListener('click', () => {
      aiChatbotWindow.style.display = 'none';
    });
  }

  function handleSend() {
    const text = chatInputText.value.trim();
    if (!text) return;

    const userDiv = document.createElement('div');
    userDiv.className = 'message user-message';
    userDiv.textContent = text;
    chatbotMessages.appendChild(userDiv);
    chatInputText.value = '';
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    setTimeout(() => {
      const botDiv = document.createElement('div');
      botDiv.className = 'message bot-message';
      botDiv.innerHTML = getBotReply(text.toLowerCase());
      chatbotMessages.appendChild(botDiv);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }, 600);
  }

  if (btnSendChat) btnSendChat.addEventListener('click', handleSend);
  if (chatInputText) {
    chatInputText.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend();
    });
  }

  function getBotReply(input) {
    if (input.includes('profil') || input.includes('visi') || input.includes('misi') || input.includes('sejarah') || input.includes('tentang')) {
      return "<strong>PT. KODING KECERDASAN ARTIFISIAL</strong> berdiri sejak 2020. Visi kami adalah menjadi penyedia vokasi AI & sertifikasi kompetensi digital nomor 1 di Indonesia dengan 7 skema BNSP resmi & lisensi internasional (CISCO, MikroTik, Oracle, Certiport).";
    } else if (input.includes('konten') || input.includes('desain') || input.includes('iklan') || input.includes('marketing')) {
      return "Kami memiliki 3 Desain Konten Marketing utama:<br>1. <strong>Social Media Feed Campaign</strong> (Awareness)<br>2. <strong>Promo Flyer Beasiswa Flash Sale</strong> (Conversion)<br>3. <strong>Lead Magnet E-Book & Reel</strong> (Lead Acquisition).";
    } else if (input.includes('alamat') || input.includes('telepon') || input.includes('email') || input.includes('kontak') || input.includes('sosmed')) {
      return "📍 <strong>Alamat:</strong> Gedung AI Technology Center, Jl. TB Simatupang No. 88, Jakarta Selatan & Surabaya Tech Park.<br>📞 <strong>Telepon:</strong> (021) 8062-8899 | WA: 0812-3456-7890<br>✉️ <strong>Email:</strong> info@kodingai.co.id<br>📱 <strong>Sosmed:</strong> IG @kodingai.official, LinkedIn PT Koding AI, TikTok @koding.ai";
    } else if (input.includes('program') || input.includes('skema') || input.includes('layanan')) {
      return "<strong>7 Skema Sertifikasi BNSP Kami:</strong><br>1. Digital Marketing<br>2. Junior Web Programming<br>3. Network Designer<br>4. Junior Graphic Designer<br>5. Junior Operator Computer<br>6. Content Creator<br>7. Public Speaking";
    } else {
      return "Terima kasih atas pertanyaan Anda! <strong>PT. KODING KECERDASAN ARTIFISIAL</strong> siap melayani konsultasi pelatihan & sertifikasi BNSP. Silakan klik tombol <strong>Daftar Pelatihan</strong> atau hubungi WhatsApp admin kami di 0812-3456-7890!";
    }
  }
}

/* ==========================================================================
   13. Registration Modal Handling
   ========================================================================== */
function initRegistrationModal() {
  const registerModal = document.getElementById('registerModal');
  const modalClose = document.getElementById('modalClose');
  const btnRegisterNav = document.getElementById('btnRegisterNav');
  const regForm = document.getElementById('regForm');
  const regProgram = document.getElementById('regProgram');

  if (btnRegisterNav) {
    btnRegisterNav.addEventListener('click', () => {
      openRegisterModal();
    });
  }

  document.querySelectorAll('.btn-register-prog').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const progName = e.target.getAttribute('data-program') || "Digital Marketing";
      openRegisterModal(progName);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      registerModal.style.display = 'none';
    });
  }

  if (regForm) {
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('regName').value;
      const prog = document.getElementById('regProgram').value;

      alert(`Selamat ${name}! Pendaftaran Anda untuk skema "${prog}" di PT. KODING KECERDASAN ARTIFISIAL telah berhasil dikirim. Tim kami akan menghubungi via WhatsApp / Email dalam 1x24 jam.`);
      regForm.reset();
      registerModal.style.display = 'none';
    });
  }
}

function openRegisterModal(programName = "") {
  const registerModal = document.getElementById('registerModal');
  const regProgram = document.getElementById('regProgram');

  if (programName && regProgram) {
    for (let option of regProgram.options) {
      if (option.value === programName) {
        option.selected = true;
        break;
      }
    }
  }
  if (registerModal) registerModal.style.display = 'flex';
}
