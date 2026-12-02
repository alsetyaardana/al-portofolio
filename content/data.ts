export type Lang = "id" | "en";
export type Bi = { id: string; en: string };
export type BiList = { id: string[]; en: string[] };

export function t(bi: Bi, lang: Lang): string {
  return bi[lang];
}

export const nav = {
  proyek: { id: "Proyek", en: "Projects" } as Bi,
  buku: { id: "Buku", en: "Book" } as Bi,
  catatan: { id: "Catatan", en: "Notes" } as Bi,
  kontak: { id: "Kontak", en: "Contact" } as Bi,
};

export const hero = {
  eyebrow: { id: "Presales Engineer · Technology Builder", en: "Presales Engineer · Technology Builder" } as Bi,
  headlineLines: {
    id: ["Memahami kebutuhan,", "merancang solusi, dan", "membuat teknologi lebih mudah diterapkan."],
    en: ["Understanding needs,", "designing solutions, and", "making technology easier to implement."],
  } as BiList,
  lead: {
    id: "Saya Alindra Setya Ardana, seorang Presales Engineer yang bekerja di persimpangan antara kebutuhan bisnis dan teknologi. Pengalaman saya mencakup enterprise network, security, infrastructure, RFID, system integration, automation, serta berbagai eksperimen software dan AI.",
    en: "I'm Alindra Setya Ardana, a Presales Engineer working at the intersection of business needs and technology. My experience spans enterprise network, security, infrastructure, RFID, system integration, automation, and various software and AI experiments.",
  } as Bi,
  availability: {
    id: "Terbuka untuk diskusi profesional, kolaborasi, dan pertukaran pengalaman.",
    en: "Open to professional discussions, collaboration, and exchanging experience.",
  } as Bi,
  ctaExperience: { id: "Lihat Pengalaman", en: "View Experience" } as Bi,
  ctaWork: { id: "Lihat Proyek", en: "View Projects" } as Bi,
  photo: {
    src: "/images/alindra-semi-formal.png",
    width: 941,
    height: 927,
    alt: "Foto semi-formal Alindra Setya Ardana",
  },
};

export const about = {
  kicker: { id: "Tentang", en: "About" } as Bi,
  title: { id: "Tentang Saya", en: "About Me" } as Bi,
  paragraphs: {
    id: [
      "Saya tertarik pada cara teknologi dapat diterjemahkan menjadi solusi yang benar-benar bisa digunakan. Dalam pekerjaan sebagai Presales Engineer, saya membantu memahami kebutuhan, memetakan solusi, melakukan technical validation, dan menjelaskan teknologi agar lebih mudah dipahami oleh pelanggan maupun partner.",
      "Di luar pekerjaan utama, saya juga membangun aplikasi, automation, dan berbagai eksperimen teknologi. Website ini menjadi tempat saya memperkenalkan diri, membagikan pengalaman, mendokumentasikan proyek, serta mencatat hal-hal yang sedang saya pelajari.",
    ],
    en: [
      "I'm interested in how technology can be translated into solutions people can actually use. As a Presales Engineer, I help understand requirements, map out solutions, run technical validation, and explain technology in ways that are easier for customers and partners to understand.",
      "Outside my main job, I also build applications, automations, and various technology experiments. This website is where I introduce myself, share my experience, document projects, and note down things I'm currently learning.",
    ],
  } as BiList,
};

export const presalesSection = {
  kicker: { id: "Peran presales", en: "Presales role" } as Bi,
  title: { id: "Peran Saya sebagai Presales Engineer", en: "My Role as a Presales Engineer" } as Bi,
  intro: {
    id: "Dalam pekerjaan presales, saya membantu menjembatani kebutuhan bisnis dengan solusi teknis yang praktis. Fokusnya bukan hanya mengenal teknologi, tetapi memahami konteks, memetakan opsi, melakukan validasi teknis, dan mengomunikasikan solusi dengan jelas.",
    en: "In presales work, I help bridge business needs with practical technical solutions. It's not just about knowing the technology — it's about understanding context, mapping options, running technical validation, and communicating solutions clearly.",
  } as Bi,
};

export const presalesRoles: { title: Bi; desc: Bi }[] = [
  {
    title: { id: "Requirement Discovery", en: "Requirement Discovery" },
    desc: {
      id: "Memahami kebutuhan, batasan, kondisi existing, dan hasil yang ingin dicapai.",
      en: "Understanding needs, constraints, existing conditions, and the outcomes to be achieved.",
    },
  },
  {
    title: { id: "Solution Mapping", en: "Solution Mapping" },
    desc: {
      id: "Menghubungkan kebutuhan bisnis dengan arsitektur, produk, dan pendekatan implementasi yang relevan.",
      en: "Connecting business needs with relevant architecture, products, and implementation approaches.",
    },
  },
  {
    title: { id: "Technical Validation", en: "Technical Validation" },
    desc: {
      id: "Menyiapkan demo, proof of concept, sizing, pengujian, serta bukti teknis sebelum solusi direkomendasikan.",
      en: "Preparing demos, proof of concept, sizing, testing, and technical evidence before a solution is recommended.",
    },
  },
  {
    title: { id: "Communication and Enablement", en: "Communication and Enablement" },
    desc: {
      id: "Menjelaskan solusi kepada pelanggan, partner, sales, dan engineer dengan tingkat kedalaman yang sesuai.",
      en: "Explaining solutions to customers, partners, sales, and engineers at the right level of depth.",
    },
  },
  {
    title: { id: "Implementation Support", en: "Implementation Support" },
    desc: {
      id: "Membantu menjaga kesesuaian antara desain solusi, kebutuhan awal, dan kondisi implementasi di lapangan.",
      en: "Helping keep the solution design, original requirements, and on-the-ground implementation aligned.",
    },
  },
];

export const experienceSection = {
  kicker: { id: "Pengalaman", en: "Experience" } as Bi,
  title: { id: "Area Pengalaman", en: "Areas of Experience" } as Bi,
  intro: {
    id: "Fokus pengalaman saya berada pada enterprise network, solution mapping, technical validation, dan RFID. Software, automation, serta AI menjadi area eksplorasi yang membantu saya membangun dan mengintegrasikan solusi dengan lebih praktis.",
    en: "My experience is focused on enterprise network, solution mapping, technical validation, and RFID. Software, automation, and AI are exploration areas that help me build and integrate solutions more practically.",
  } as Bi,
};

export const experienceAreas: { title: Bi; desc: Bi }[] = [
  {
    title: { id: "Enterprise Network", en: "Enterprise Network" },
    desc: {
      id: "Pengalaman dalam kebutuhan jaringan enterprise, termasuk desain konektivitas, segmentasi, dan diskusi teknis dengan stakeholder.",
      en: "Experience with enterprise network requirements, including connectivity design, segmentation, and technical discussions with stakeholders.",
    },
  },
  {
    title: { id: "Cybersecurity", en: "Cybersecurity" },
    desc: {
      id: "Terlibat dalam pemetaan kebutuhan security dan komunikasi solusi yang sesuai dengan risiko serta kondisi operasional.",
      en: "Involved in mapping security requirements and communicating solutions that match risk and operational conditions.",
    },
  },
  {
    title: { id: "Infrastructure & Datacenter", en: "Infrastructure & Datacenter" },
    desc: {
      id: "Membantu membaca kebutuhan infrastructure, datacenter, dan platform pendukung agar desain solusi lebih realistis untuk diterapkan.",
      en: "Helping read infrastructure, datacenter, and supporting platform requirements so solution designs are more realistic to implement.",
    },
  },
  {
    title: { id: "RFID & Operational Visibility", en: "RFID & Operational Visibility" },
    desc: {
      id: "Mengerjakan pendekatan RFID untuk membantu visibilitas aset dan pergerakan operasional tanpa membuka detail pelanggan.",
      en: "Working on RFID approaches to help with asset visibility and operational movement, without disclosing customer details.",
    },
  },
  {
    title: { id: "Automation & System Integration", en: "Automation & System Integration" },
    desc: {
      id: "Membangun dan mengeksplorasi automation untuk menghubungkan data, workflow, dan sistem yang sebelumnya berjalan terpisah.",
      en: "Building and exploring automation to connect data, workflows, and systems that previously ran separately.",
    },
  },
  {
    title: { id: "Software & AI Experiments", en: "Software & AI Experiments" },
    desc: {
      id: "Mengembangkan aplikasi dan eksperimen AI sebagai cara belajar, membuat prototipe, dan menguji ide secara praktis.",
      en: "Developing applications and AI experiments as a way to learn, prototype, and test ideas practically.",
    },
  },
];

export const workSection = {
  kicker: { id: "Proyek terpilih", en: "Selected projects" } as Bi,
  title: { id: "Proyek & Eksperimen Pilihan", en: "Selected Projects & Experiments" } as Bi,
  homeIntro: {
    id: "5 studi kasus terbaik dari project yang saya handle, baik dalam konteks profesional maupun pribadi. Scroll untuk melihat tiap proyek satu per satu.",
    en: "The 5 best case studies from projects I've handled, both professional and personal. Scroll to see each project one at a time.",
  } as Bi,
  allIntro: {
    id: "Daftar lengkap project yang saya handle, baik dalam konteks profesional maupun pribadi. Sebagian berupa case study, sebagian lainnya adalah eksperimen untuk menguji ide, workflow, dan pendekatan integrasi.",
    en: "A complete list of projects I've handled, both professional and personal. Some are case studies, others are experiments to test ideas, workflows, and integration approaches.",
  } as Bi,
  allTitle: { id: "Semua Proyek & Eksperimen", en: "All Projects & Experiments" } as Bi,
  labelKonteks: { id: "Konteks:", en: "Context:" } as Bi,
  labelRole: { id: "Role:", en: "Role:" } as Bi,
  labelSolusi: { id: "Ringkasan Solusi:", en: "Solution Summary:" } as Bi,
  viewAll: { id: "Lihat semua proyek", en: "View all projects" } as Bi,
};

export type Project = {
  slug: string;
  type: Bi;
  status: Bi;
  title: Bi;
  konteks: Bi;
  role: Bi;
  solusi: Bi;
  tags: string;
  image: { src: string; width: number; height: number; alt: string };
  featured: boolean;
  topPick: boolean;
};

export function getTopPicks(list: Project[]) {
  return list.filter((p) => p.topPick);
}

export const projects: Project[] = [
  {
    slug: "network-hospital",
    type: { id: "Professional Use Case", en: "Professional Use Case" },
    status: { id: "Handled", en: "Handled" },
    title: { id: "Network Hospital", en: "Network Hospital" },
    konteks: {
      id: "Sebuah rumah sakit baru belum memiliki network, sehingga dibutuhkan solusi end-to-end untuk router, switch, dan access point.",
      en: "A new hospital had no network in place, so an end-to-end solution was needed for routers, switches, and access points.",
    },
    role: {
      id: "Presales Engineer, dengan dukungan teknis sementara selama masa transisi implementasi.",
      en: "Presales Engineer, with temporary technical support during the implementation transition.",
    },
    solusi: {
      id: "Memberikan solusi end-to-end menggunakan Maipu agar kebutuhan network dasar rumah sakit dapat mendukung operasional.",
      en: "Delivered an end-to-end solution using Maipu so the hospital's basic network needs could support daily operations.",
    },
    tags: "Network design · Router · Switch · Access point · Maipu",
    image: {
      src: "/images/work-network-hospital.png",
      width: 1600,
      height: 900,
      alt: "Ilustrasi solusi network hospital end-to-end",
    },
    featured: true,
    topPick: true,
  },
  {
    slug: "ngfw-hospital",
    type: { id: "Professional Use Case", en: "Professional Use Case" },
    status: { id: "Handled", en: "Handled" },
    title: { id: "NGFW Hospital", en: "NGFW Hospital" },
    konteks: {
      id: "Rumah sakit belum memiliki firewall untuk memproteksi network dan server yang di-deploy di site, sehingga rentan dari serangan.",
      en: "The hospital had no firewall to protect the network and servers deployed on-site, leaving them vulnerable to attacks.",
    },
    role: { id: "Presales Engineer & Technical Implementation.", en: "Presales Engineer & Technical Implementation." },
    solusi: {
      id: "Pengembangan dari kebutuhan network basic dengan menambahkan NGFW untuk memproteksi network di customer.",
      en: "Built on top of the basic network setup by adding an NGFW to protect the customer's network.",
    },
    tags: "NGFW · Firewall · Network security · Hillstone",
    image: {
      src: "/images/work-ngfw-hospital.png",
      width: 1600,
      height: 900,
      alt: "Ilustrasi solusi NGFW untuk proteksi network rumah sakit",
    },
    featured: true,
    topPick: true,
  },
  {
    slug: "rfid-aset-tracking",
    type: { id: "Professional Use Case", en: "Professional Use Case" },
    status: { id: "Handled", en: "Handled" },
    title: { id: "RFID Aset Tracking", en: "RFID Asset Tracking" },
    konteks: {
      id: "User memiliki aset furnitur dan IT seperti laptop yang perlu diaudit tiap bulan. Saat ini audit masih dilakukan manual dan memakan waktu lama.",
      en: "The customer had furniture and IT assets such as laptops that needed monthly audits. Audits were still done manually and took a long time.",
    },
    role: { id: "Presales Engineer.", en: "Presales Engineer." },
    solusi: {
      id: "Menerapkan solusi RFID untuk asset tracking, sehingga proses audit dapat dilakukan dalam hitungan jam.",
      en: "Implemented an RFID solution for asset tracking, so the audit process could be completed within hours.",
    },
    tags: "RFID · Asset tracking · Audit automation",
    image: {
      src: "/images/work-rfid-asset-tracking.png",
      width: 1600,
      height: 900,
      alt: "Ilustrasi solusi RFID untuk asset tracking",
    },
    featured: true,
    topPick: true,
  },
  {
    slug: "eas-gate-rfid",
    type: { id: "Professional Use Case", en: "Professional Use Case" },
    status: { id: "Handled", en: "Handled" },
    title: { id: "EAS Gate RFID", en: "EAS Gate RFID" },
    konteks: {
      id: "User merupakan penjualan retail toko baju yang memerlukan solusi anti-theft untuk barang mereka.",
      en: "The customer was a clothing retailer that needed an anti-theft solution for their merchandise.",
    },
    role: { id: "Presales Engineer.", en: "Presales Engineer." },
    solusi: {
      id: "Menerapkan solusi berbasis RFID EAS gate di store user untuk anti-theft, sehingga barang yang belum dibayar akan membunyikan alarm.",
      en: "Implemented an RFID EAS gate solution at the customer's store for anti-theft, so unpaid items would trigger an alarm.",
    },
    tags: "RFID · EAS gate · Retail security · Anti-theft",
    image: {
      src: "/images/work-eas-gate-rfid.png",
      width: 1600,
      height: 900,
      alt: "Ilustrasi solusi EAS gate RFID untuk retail anti-theft",
    },
    featured: true,
    topPick: false,
  },
  {
    slug: "rfid-linen-visibility",
    type: { id: "Professional Use Case", en: "Professional Use Case" },
    status: { id: "Handled", en: "Handled" },
    title: { id: "RFID Linen Visibility", en: "RFID Linen Visibility" },
    konteks: {
      id: "Solusi visibilitas pergerakan linen yang menghubungkan software, RFID, dan workflow operasional hospitality.",
      en: "A linen movement visibility solution connecting software, RFID, and hospitality operational workflows.",
    },
    role: {
      id: "Membantu memetakan kebutuhan, alur solusi, dan pembuktian teknis tanpa membuka informasi pelanggan.",
      en: "Helped map out requirements, the solution flow, and technical proof-of-concept without disclosing customer information.",
    },
    solusi: {
      id: "Pendekatan integrasi RFID dan software untuk membuat pergerakan item lebih mudah dilihat oleh tim operasional.",
      en: "An RFID and software integration approach to make item movement easier for the operations team to see.",
    },
    tags: "RFID · System integration · Operational workflow",
    image: {
      src: "/images/work-rfid-linen-visibility.png",
      width: 1600,
      height: 900,
      alt: "Ilustrasi solusi RFID Linen Visibility",
    },
    featured: true,
    topPick: true,
  },
  {
    slug: "paralife",
    type: { id: "Personal System", en: "Personal System" },
    status: { id: "Active Development", en: "Active Development" },
    title: { id: "Paralife", en: "Paralife" },
    konteks: {
      id: "Dalam kehidupan harian, sering kali dibutuhkan second brain untuk membantu menjaga keseimbangan antara kebutuhan personal dan profesional.",
      en: "In everyday life, a second brain is often needed to help maintain balance between personal and professional needs.",
    },
    role: { id: "Product Owner · Solution Designer · Developer.", en: "Product Owner · Solution Designer · Developer." },
    solusi: {
      id: "Personal productivity and life-management system yang menghubungkan task, activity, planning, focus session, capture, dan personal finance dalam satu environment.",
      en: "A personal productivity and life-management system connecting tasks, activities, planning, focus sessions, capture, and personal finance in one environment.",
    },
    tags: "PARA method · Timeboxing · Centralized management · Web and Android application",
    image: {
      src: "/images/work-paralife-ai.png",
      width: 1600,
      height: 900,
      alt: "Ilustrasi Paralife AI untuk second brain dan daily management",
    },
    featured: true,
    topPick: true,
  },
  {
    slug: "laut-jaya",
    type: { id: "Independent Project", en: "Independent Project" },
    status: { id: "Active Development", en: "Active Development" },
    title: { id: "Laut Jaya", en: "Laut Jaya" },
    konteks: {
      id: "Usaha penjualan diesel dan minyak memiliki kendala visibility terhadap stok barang, penjualan, pembayaran, piutang, nota, dan laporan bisnis.",
      en: "A diesel and oil retail business struggled with visibility over stock, sales, payments, receivables, invoices, and business reports.",
    },
    role: { id: "Product Owner · Solution Designer · Developer.", en: "Product Owner · Solution Designer · Developer." },
    solusi: {
      id: "Operational system yang membantu pencatatan penjualan, pembayaran, piutang, pencetakan nota, dan penyusunan laporan bisnis agar kondisi usaha lebih mudah dipantau.",
      en: "An operational system that helps record sales, payments, and receivables, print invoices, and compile business reports so the business is easier to monitor.",
    },
    tags: "Web application · Android application · Stock visibility · Sales operation",
    image: {
      src: "/images/work-laut-jaya.png",
      width: 1600,
      height: 900,
      alt: "Ilustrasi aplikasi operasional Laut Jaya",
    },
    featured: false,
    topPick: false,
  },
  {
    slug: "rfid-warehouse",
    type: { id: "Professional Use Case", en: "Professional Use Case" },
    status: { id: "Handled", en: "Handled" },
    title: { id: "RFID for Warehouse", en: "RFID for Warehouse" },
    konteks: {
      id: "Setelah proses produksi, penempatan barang di gudang masih membutuhkan operator forklift dan operator system untuk mendata serta menempatkan barang. Proses ini rentan terkendala karena human error.",
      en: "After production, warehouse placement still required a forklift operator and a system operator to record and place items — a process prone to human error.",
    },
    role: {
      id: "Presales Engineer yang menyesuaikan solusi product dengan kondisi customer, termasuk proses proof of concept.",
      en: "Presales Engineer who tailored the product solution to the customer's conditions, including the proof-of-concept process.",
    },
    solusi: {
      id: "Membawa solusi RFID dengan tag pada palet dan rack, fixed reader di depan forklift, serta tablet agar operasional dapat dilakukan oleh satu operator forklift.",
      en: "Brought an RFID solution with tags on pallets and racks, a fixed reader mounted on the forklift, and a tablet so operations could be handled by a single forklift operator.",
    },
    tags: "RFID · Warehouse operation · Fixed reader · Pallet and rack tagging · POC",
    image: {
      src: "/images/work-rfid-warehouse.png",
      width: 1600,
      height: 900,
      alt: "Ilustrasi solusi RFID untuk operasional warehouse",
    },
    featured: false,
    topPick: false,
  },
  {
    slug: "automation-finance",
    type: { id: "Personal Case", en: "Personal Case" },
    status: { id: "Automation", en: "Automation" },
    title: { id: "Automation Finance", en: "Automation Finance" },
    konteks: {
      id: "Pendataan pengeluaran pribadi sering kali sulit dijaga konsistensinya jika dilakukan secara manual.",
      en: "Keeping personal expense records consistent is often hard to maintain when done manually.",
    },
    role: { id: "Solution Builder.", en: "Solution Builder." },
    solusi: {
      id: "Memanfaatkan n8n untuk otomatisasi input ke sistem finance pribadi, sehingga pencatatan pengeluaran dapat berjalan lebih terstruktur.",
      en: "Used n8n to automate data entry into a personal finance system, making expense tracking more structured.",
    },
    tags: "n8n · Personal finance · Workflow automation · Data entry",
    image: {
      src: "/images/work-automation-finance.png",
      width: 1600,
      height: 900,
      alt: "Ilustrasi automation finance pribadi menggunakan n8n",
    },
    featured: false,
    topPick: false,
  },
];

export const ctaNotes = {
  kicker: { id: "Catatan", en: "Notes" } as Bi,
  title: { id: "Catatan & Experience Sharing", en: "Notes & Experience Sharing" } as Bi,
  body: {
    id: "Saya menulis tentang hal-hal yang saya temui dan pelajari, mulai dari network, security, infrastructure, RFID, automation, software development, AI, hingga proses belajar dan pengembangan diri.",
    en: "I write about things I encounter and learn — from network, security, infrastructure, RFID, automation, and software development, to AI, learning processes, and personal growth.",
  } as Bi,
  action: { id: "Baca Catatan Saya", en: "Read My Notes" } as Bi,
};

export const ctaBooks = {
  kicker: { id: "Buku", en: "Book" } as Bi,
  title: { id: "Buku yang Saya Tulis", en: "Books I've Written" } as Bi,
  body: {
    id: "Beberapa buku gratis yang saya tulis dari pengalaman kerja langsung, bukan teori akademik, mulai dari komunikasi, karier, sampai topik lain yang akan menyusul. Semua bisa dibaca dan diunduh gratis dalam format PDF.",
    en: "A few free books I've written from direct work experience, not academic theory — covering communication, career, and more topics to come. All can be read and downloaded for free in PDF format.",
  } as Bi,
  action: { id: "Lihat Semua Buku", en: "See All Books" } as Bi,
};

export const contact = {
  kicker: { id: "Kontak", en: "Contact" } as Bi,
  title: { id: "Mari Terhubung", en: "Let's Connect" } as Bi,
  body: {
    id: "Terbuka untuk diskusi profesional, kolaborasi, sharing pengalaman, dan proyek independen. Untuk peluang profesional atau kebutuhan CV lengkap, silakan hubungi saya secara langsung.",
    en: "Open to professional discussions, collaboration, sharing experience, and independent projects. For professional opportunities or a full CV, please reach out to me directly.",
  } as Bi,
  cvNote: {
    id: "CV lengkap tersedia berdasarkan permintaan untuk kebutuhan profesional yang relevan.",
    en: "A full CV is available upon request for relevant professional needs.",
  } as Bi,
  emailLabel: { id: "Email", en: "Email" } as Bi,
  whatsappLabel: { id: "WhatsApp", en: "WhatsApp" } as Bi,
  whatsappAction: { id: "Chat melalui WhatsApp", en: "Chat on WhatsApp" } as Bi,
  email: "asetyaardana@gmail.com",
  whatsapp: "https://wa.me/6281393657195",
};

export const externalLinks = {
  notes: "https://notes.alindra.my.id/",
  buku: "/buku",
  proyek: "/proyek",
  kontak: "/kontak",
};

export const bukuListPage = {
  kicker: { id: "Buku", en: "Book" } as Bi,
  title: { id: "Buku yang Saya Tulis", en: "Books I've Written" } as Bi,
  intro: {
    id: "Kumpulan buku gratis yang saya tulis dari pengalaman kerja langsung, bukan teori akademik. Semua bisa dibaca dan diunduh gratis dalam format PDF.",
    en: "A collection of free books I've written from direct work experience, not academic theory. All can be read and downloaded for free in PDF format.",
  } as Bi,
  ebookLabel: { id: "Ebook Gratis", en: "Free Ebook" } as Bi,
  readMore: { id: "Baca Selengkapnya", en: "Read More" } as Bi,
  download: { id: "Download PDF", en: "Download PDF" } as Bi,
};

export const bookDetailPage = {
  breadcrumbHome: { id: "Beranda", en: "Home" } as Bi,
  breadcrumbBuku: { id: "Buku", en: "Book" } as Bi,
  downloadCta: { id: "Download PDF Gratis", en: "Download Free PDF" } as Bi,
  tocCta: { id: "Lihat Daftar Isi", en: "View Table of Contents" } as Bi,
  detailTitle: { id: "Detail Buku", en: "Book Details" } as Bi,
  ringkasanKicker: { id: "Ringkasan", en: "Summary" } as Bi,
  ringkasanTitle: { id: "Tentang Buku Ini", en: "About This Book" } as Bi,
  untukSiapaKicker: { id: "Untuk Siapa", en: "Who It's For" } as Bi,
  untukSiapaTitle: { id: "Cocok Dibaca Siapa Saja", en: "Who This Book Is For" } as Bi,
  untukSiapaIntro: {
    id: 'Pembaca utama buku ini adalah siswa dan lulusan SMK, terutama yang ngerasa dikotakkan sebagai "anak teknis" dan belum yakin kalau value mereka bisa lebih dari sekadar skill praktis. Tapi isinya juga relevan buat siapa aja yang kerja dan harus komunikasi tiap hari, entah itu presentasi formal, meeting kecil, atau sekadar chat kerja yang gampang disalahartikan.',
    en: 'The primary readers of this book are vocational school (SMK) students and graduates, especially those who feel boxed in as "technical people" and aren\'t yet convinced their value can go beyond practical skills. But the content is also relevant for anyone who works and has to communicate every day — a formal presentation, a small meeting, or just a work chat that\'s easy to misread.',
  } as Bi,
  daftarIsiKicker: { id: "Struktur Buku", en: "Book Structure" } as Bi,
  daftarIsiTitle: { id: "Daftar Isi", en: "Table of Contents" } as Bi,
  tentangPenulisKicker: { id: "Tentang Penulis", en: "About the Author" } as Bi,
  bacaProfil: { id: "Baca profil lengkap saya", en: "Read my full profile" } as Bi,
  detailLabels: {
    penulis: { id: "Penulis", en: "Author" } as Bi,
    bahasa: { id: "Bahasa", en: "Language" } as Bi,
    format: { id: "Format", en: "Format" } as Bi,
    ukuran: { id: "Ukuran File", en: "File Size" } as Bi,
    bab: { id: "Jumlah Bab", en: "Chapters" } as Bi,
    harga: { id: "Harga", en: "Price" } as Bi,
  },
};

export type Book = {
  slug: string;
  title: Bi;
  eyebrow: Bi;
  lead: Bi;
  quote: Bi;
  summary: BiList;
  audiences: { title: Bi; desc: Bi }[];
  toc: { part: Bi; chapters: BiList }[];
  tocNote: Bi;
  author: { name: string; bio: Bi };
  details: { penulis: string; bahasa: Bi; format: string; ukuran: string; bab: Bi; harga: Bi };
  cover: { src: string; width: number; height: number; alt: string };
  pdf: string;
};

export const books: Book[] = [
  {
    slug: "bukan-cuma-berani-tapi-siap",
    title: { id: "Bukan Cuma Berani, Tapi Siap", en: "Not Just Brave, But Ready" },
    eyebrow: { id: "Buku · Ebook Gratis", en: "Book · Free Ebook" },
    lead: {
      id: "Cerita lulusan SMK belajar komunikasi dari nol, dari anak introvert yang susah nyapa orang sampai dipercaya customer sebagai Presales Engineer di Jakarta. Ditulis jujur dari pengalaman kerja langsung, termasuk bagian-bagian yang gagal.",
      en: "The story of a vocational school graduate learning communication from scratch — from an introvert who struggled to greet people to being trusted by customers as a Presales Engineer in Jakarta. Written honestly from direct work experience, including the parts that failed.",
    },
    quote: {
      id: "Saya cuma baca teks di slide. Itu titik saya sadar, berani doang nggak cukup.",
      en: "I was just reading the text off the slide. That's when I realized — being brave alone isn't enough.",
    },
    summary: {
      id: [
        "Buku ini bukan soal cara jago ngomong di panggung. Ini soal cara berkomunikasi yang bisa dipercaya di kerja sehari-hari, mulai dari chat singkat ke atasan, koordinasi sama tim, sampai presentasi ke customer. Berdasarkan pengalaman Alindra sendiri sebagai Presales Engineer, dua faktor yang paling sering nentuin apakah komunikasi dipercaya orang lain atau nggak adalah keberanian dan persiapan. Tanpa keberanian, orang nggak akan pernah coba. Tanpa persiapan, keberanian itu cuma jadi PD kosong yang lama-lama bikin orang kehilangan kepercayaan.",
        "Pendekatan yang dipakai bukan teori akademik, tapi cerita pengalaman kerja langsung: dari miskomunikasi lewat chat, koordinasi tim yang nggak sinkron, sampai kegagalan membaca teks slide di depan customer. Buku ini juga menyertakan data pendukung soal kenapa komunikasi jadi soft skill yang paling dicari di dunia kerja, serta kerangka latihan konkret: tahapan latihan keberanian yang realistis, dan lima kebiasaan persiapan yang bisa langsung dipraktikkan.",
      ],
      en: [
        "This book isn't about how to be a great public speaker on stage. It's about communicating in a way people can trust in everyday work — from a quick chat with your boss, to team coordination, to presenting to a customer. Based on Alindra's own experience as a Presales Engineer, the two factors that most often determine whether your communication is trusted are courage and preparation. Without courage, you'll never even try. Without preparation, that courage becomes empty confidence that eventually costs you people's trust.",
        "The approach here isn't academic theory, but stories from direct work experience: miscommunication over chat, uncoordinated team efforts, and the failure of reading text straight off a slide in front of a customer. This book also includes supporting data on why communication has become the most sought-after soft skill in the workplace, along with a concrete practice framework: realistic stages for building courage, and five preparation habits you can start practicing right away.",
      ],
    },
    audiences: [
      {
        title: { id: "Siswa & Lulusan SMK", en: "Vocational School (SMK) Students & Graduates" },
        desc: {
          id: "Yang ngerasa value-nya cuma soal skill teknis dan belum yakin komunikasi itu bisa dilatih tanpa modal besar.",
          en: "Those who feel their value is only about technical skills, and aren't yet convinced communication can be trained without a big budget.",
        },
      },
      {
        title: { id: "Pekerja Baru", en: "New Employees" },
        desc: {
          id: "Yang harus presentasi, meeting, dan koordinasi tim tapi belum pernah dapet pelatihan komunikasi formal.",
          en: "Those who have to present, attend meetings, and coordinate with teams but have never had formal communication training.",
        },
      },
      {
        title: { id: "Anak Teknis", en: "Technical People" },
        desc: {
          id: "Yang mikir komunikasi cuma soal keberanian, dan belum sadar persiapan juga sama pentingnya.",
          en: "Those who think communication is only about courage, and haven't yet realized preparation matters just as much.",
        },
      },
    ],
    toc: [
      {
        part: {
          id: "Bagian 1 — Kenapa Komunikasi Itu Penting",
          en: "Part 1 — Why Communication Matters",
        },
        chapters: {
          id: [
            "Pembuka: Dari Sukoharjo ke Jakarta, Dipaksa Bicara",
            "Komunikasi Itu Lebih dari Sekadar Berani Ngomong di Panggung",
            '"Yang Penting PD": Setengah Benar, Setengah Nyesatin',
            "Bukan Cuma Perasaan Saya: Data di Baliknya",
          ],
          en: [
            "Opening: From Sukoharjo to Jakarta, Forced to Speak",
            "Communication Is More Than Just Being Brave on Stage",
            '"Just Be Confident": Half True, Half Misleading',
            "Not Just My Feeling: The Data Behind It",
          ],
        },
      },
      {
        part: { id: "Bagian 2 — Dua Pilar", en: "Part 2 — Two Pillars" },
        chapters: {
          id: ["Pilar 1: Keberanian", "Pilar 2: Persiapan", "Titik Ketemu Dua Pilar"],
          en: ["Pillar 1: Courage", "Pillar 2: Preparation", "Where the Two Pillars Meet"],
        },
      },
      {
        part: { id: "Bagian 3 — Cara Latihannya", en: "Part 3 — How to Practice" },
        chapters: {
          id: [
            "Cara Latihan Keberanian yang Realistis",
            "Cara Latihan Persiapan dan Penyampaian",
            "Kesalahan yang Masih Saya Alami",
          ],
          en: [
            "A Realistic Way to Practice Courage",
            "How to Practice Preparation and Delivery",
            "Mistakes I Still Make",
          ],
        },
      },
      {
        part: { id: "Bagian 4 — Penutup", en: "Part 4 — Closing" },
        chapters: {
          id: ["Rangkuman: Bukan Cuma Jago di Panggung", "Pesan Penutup buat Anak SMK"],
          en: ["Summary: Not Just Great on Stage", "Closing Message for SMK Students"],
        },
      },
    ],
    tocNote: {
      id: "Dilengkapi juga dengan glossary, lampiran checklist latihan, pertanyaan refleksi, dan daftar referensi.",
      en: "Also includes a glossary, a practice checklist appendix, reflection questions, and a reference list.",
    },
    author: {
      name: "Alindra Setya Ardana",
      bio: {
        id: "Saya lulusan SMK Negeri 5 Sukoharjo jurusan TKJ, sekarang bekerja sebagai Presales Engineer di Jakarta. Saya bukan trainer komunikasi bersertifikat, bukan juga akademisi yang riset soal public speaking. Semua yang ada di buku ini murni dari pengalaman kerja saya sendiri, termasuk bagian yang gagalnya, bukan cuma yang berhasil.",
        en: "I'm a graduate of SMK Negeri 5 Sukoharjo, majoring in Computer and Network Engineering (TKJ), now working as a Presales Engineer in Jakarta. I'm not a certified communication trainer, nor an academic who researches public speaking. Everything in this book comes purely from my own work experience — including the parts that failed, not just the ones that worked.",
      },
    },
    details: {
      penulis: "Alindra Setya Ardana",
      bahasa: { id: "Indonesia", en: "Indonesian" },
      format: "PDF (Ebook)",
      ukuran: "± 1 MB",
      bab: { id: "12 bab, 4 bagian", en: "12 chapters, 4 parts" },
      harga: { id: "Gratis", en: "Free" },
    },
    cover: {
      src: "/buku/bukan-cuma-berani-tapi-siap/cover.jpg",
      width: 800,
      height: 1130,
      alt: "Cover buku Bukan Cuma Berani, Tapi Siap karya Alindra Setya Ardana",
    },
    pdf: "/buku/bukan-cuma-berani-tapi-siap/bukan-cuma-berani-tapi-siap.pdf",
  },
];
