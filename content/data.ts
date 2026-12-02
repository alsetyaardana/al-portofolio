export type Lang = "id" | "en";
export type Bi = { id: string; en: string };
export type BiList = { id: string[]; en: string[] };

export function t(bi: Bi, lang: Lang): string {
  return bi[lang];
}

export const nav = {
  proyek: { id: "Proyek", en: "Projects" } as Bi,
  blog: { id: "Blog", en: "Blog" } as Bi,
  buku: { id: "Buku", en: "Book" } as Bi,
  about: { id: "About Me", en: "About Me" } as Bi,
};

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/alindra-setya-ardana-7a0a78281/",
  github: "https://github.com/alsetyaardana",
};

export const hub = {
  headlineLines: {
    id: ["Karya, catatan,", "dan perjalanan saya."],
    en: ["My work, notes,", "and journey."],
  } as BiList,
  lead: {
    id: "Halo, selamat datang di ruang pribadi saya — tempat berkumpulnya cerita tentang siapa saya, apa yang sudah saya kerjakan, buku, serta pemikiran yang saya tuangkan lewat tulisan.",
    en: "Hi, welcome to my personal space — a hub gathering who I am, the work I've done, books, and the thoughts I put into writing.",
  } as Bi,
  cards: {
    proyekKicker: { id: "01 · Proyek", en: "01 · Projects" } as Bi,
    proyekTitle: { id: "Studi Kasus & Sistem", en: "Case Studies & Systems" } as Bi,
    proyekDesc: {
      id: "Enterprise network, NDR & EDR, RFID visibility, hingga AI Personal Assistant berbasis Hermes.",
      en: "Enterprise networks, NDR & EDR, RFID visibility, and a Hermes-based AI Personal Assistant.",
    } as Bi,
    proyekCta: { id: "Lihat semua proyek", en: "Explore all projects" } as Bi,
    blogKicker: { id: "02 · Blog", en: "02 · Blog" } as Bi,
    blogTitle: { id: "Catatan & Tulisan", en: "Notes & Articles" } as Bi,
    blogDesc: {
      id: "Catatan teknis, produktivitas, dan tulisan personal dengan penanda transparan AI-assisted dan orisinal.",
      en: "Technical notes, productivity reflections, and personal writing with clear AI-assisted and original labels.",
    } as Bi,
    blogCta: { id: "Baca semua artikel", en: "Browse all articles" } as Bi,
    bukuKicker: { id: "03 · Buku", en: "03 · Book" } as Bi,
    bukuTitle: { id: "Ebook Gratis", en: "Free Ebook" } as Bi,
    bukuDesc: {
      id: "Cerita & kerangka komunikasi kerja dari pengalaman lapangan langsung dalam format PDF.",
      en: "Workplace communication stories and frameworks from direct experience in free PDF format.",
    } as Bi,
    bukuCta: { id: "Lihat detail buku", en: "View book details" } as Bi,
    aboutKicker: { id: "04 · About Me", en: "04 · About Me" } as Bi,
    aboutTitle: { id: "Profil, Pengalaman & Kontak", en: "Profile, Experience & Contact" } as Bi,
    aboutDesc: {
      id: "Peran dalam menjembatani kebutuhan bisnis dan teknologi, area keahlian, serta kontak langsung.",
      en: "Bridging business needs and technology, areas of expertise, and direct contact details.",
    } as Bi,
    aboutCta: { id: "Buka About Me", en: "Open About Me" } as Bi,
    contactCta: { id: "Kontak", en: "Contact" } as Bi,
  },
};

export const hero = {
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
    id: "Studi kasus terbaik dari project yang saya handle, baik dalam konteks profesional maupun pribadi.",
    en: "Top case studies from projects I've handled, both professional and personal.",
  } as Bi,
  allIntro: {
    id: "Daftar lengkap project yang saya handle, baik dalam konteks profesional maupun pribadi. Sebagian berupa case study, sebagian lainnya adalah eksperimen untuk menguji ide, workflow, dan integrasi AI.",
    en: "A complete list of projects I've handled, both professional and personal. Some are case studies, others are experiments to test ideas, workflows, and AI integration.",
  } as Bi,
  allTitle: { id: "Semua Proyek & Eksperimen", en: "All Projects & Experiments" } as Bi,
  filterAll: { id: "Semua", en: "All" } as Bi,
  filterPro: { id: "Professional", en: "Professional" } as Bi,
  filterPersonal: { id: "Personal & Independent", en: "Personal & Independent" } as Bi,
  labelKonteks: { id: "Konteks:", en: "Context:" } as Bi,
  labelRole: { id: "Role:", en: "Role:" } as Bi,
  labelSolusi: { id: "Ringkasan Solusi:", en: "Solution Summary:" } as Bi,
  viewAll: { id: "Lihat semua proyek", en: "View all projects" } as Bi,
};

export type Project = {
  slug: string;
  category: "professional" | "personal";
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
    slug: "ndr-endpoint-security",
    category: "professional",
    type: { id: "Professional Use Case", en: "Professional Use Case" },
    status: { id: "Handled", en: "Handled" },
    title: { id: "NDR & Endpoint Security", en: "NDR & Endpoint Security" },
    konteks: {
      id: "Sebuah perusahaan logistik membutuhkan visualisasi keamanan menyeluruh dari sisi endpoint dan network, karena sebelumnya baru menggunakan endpoint security saja.",
      en: "A logistics company needed unified security visibility across both endpoints and the network, as they previously only had endpoint security in place.",
    },
    role: {
      id: "Presales Engineer — dari requirement discovery, solution mapping, hingga technical validation (POC).",
      en: "Presales Engineer — from requirement discovery and solution mapping through technical validation (POC).",
    },
    solusi: {
      id: "Menawarkan solusi terintegrasi AIStorm EDR & NDR sebagai satu paket perlindungan yang mampu membaca aktivitas jaringan, mendeteksi anomali, dan mengidentifikasi kerentanan di lingkungan customer.",
      en: "Proposed an integrated AIStorm EDR & NDR solution as a unified protection suite capable of reading network activity, detecting anomalies, and identifying vulnerabilities across the customer environment.",
    },
    tags: "NDR · EDR · AIStorm · Endpoint security · Network visibility · POC",
    image: {
      src: "/images/work-ndr-endpoint-security.png",
      width: 1600,
      height: 900,
      alt: "Ilustrasi solusi AIStorm EDR dan NDR untuk perusahaan logistik",
    },
    featured: true,
    topPick: true,
  },
  {
    slug: "ai-personal-assistant",
    category: "personal",
    type: { id: "Personal Project", en: "Personal Project" },
    status: { id: "Active Development", en: "Active Development" },
    title: { id: "AI Personal Assistant", en: "AI Personal Assistant" },
    konteks: {
      id: "Untuk meminimalisir input manual satu per satu di berbagai sistem, dibutuhkan tool yang dapat menerima natural language, gambar, dan voice note untuk pencatatan pekerjaan, kuliah, habits, finance, hingga pengelolaan server.",
      en: "To minimize repetitive manual data entry across systems, a unified tool was needed to accept natural language, images, and voice notes for tracking work, university, habits, finance, and server tasks.",
    },
    role: {
      id: "Product Owner · Solution Designer · AI Agent Builder.",
      en: "Product Owner · Solution Designer · AI Agent Builder.",
    },
    solusi: {
      id: "Mengkustomisasi AI agent berbasis Hermes yang terintegrasi dengan data pribadi untuk pencatatan multimodal harian sekaligus manajemen infrastruktur pribadi seperti VPS Debian dan DNS Cloudflare.",
      en: "Customized a Hermes-based AI agent integrated with personal data for multimodal daily tracking as well as managing personal infrastructure including a Debian VPS and Cloudflare DNS.",
    },
    tags: "AI Agent · Hermes · Multimodal · Debian VPS · Cloudflare DNS · Productivity",
    image: {
      src: "/images/work-ai-personal-assistant.png",
      width: 1600,
      height: 900,
      alt: "Ilustrasi AI Personal Assistant berbasis Hermes untuk produktivitas dan manajemen infrastruktur",
    },
    featured: true,
    topPick: true,
  },
  {
    slug: "network-hospital",
    category: "professional",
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
    category: "professional",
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
    category: "professional",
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
    category: "professional",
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
    category: "professional",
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
    slug: "laut-jaya",
    category: "personal",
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
    category: "professional",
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
];

export const blogCopy = {
  kicker: { id: "Blog", en: "Blog" } as Bi,
  title: { id: "Catatan & Tulisan", en: "Blog & Technical Notes" } as Bi,
  intro: {
    id: "Kumpulan catatan teknis, produktivitas, dan pengalaman pribadi. Setiap artikel ditandai secara transparan antara tulisan AI-assisted dan tulisan manual.",
    en: "A collection of technical notes, productivity reflections, and personal experiences. Every article is transparently marked as AI-assisted or original.",
  } as Bi,
  searchPlaceholder: { id: "Cari judul, topik, atau tag...", en: "Search title, topic, or tag..." } as Bi,
  filterAll: { id: "Semua", en: "All" } as Bi,
  filterOriginal: { id: "Tulisan Sendiri", en: "Original" } as Bi,
  filterAi: { id: "AI-Assisted", en: "AI-Assisted" } as Bi,
  allCategories: { id: "Semua Kategori", en: "All Categories" } as Bi,
  allLangs: { id: "Semua Bahasa", en: "All Languages" } as Bi,
  badgeAi: { id: "AI-Assisted", en: "AI-Assisted" } as Bi,
  badgeOriginal: { id: "Tulisan Sendiri", en: "Original" } as Bi,
  aiDisclosure: {
    id: "Catatan ini ditulis dan dirapikan dengan bantuan AI, lalu dikurasi oleh Alindra.",
    en: "This note was drafted and structured with AI assistance and curated by Alindra.",
  } as Bi,
  originalDisclosure: {
    id: "Ditulis langsung secara manual oleh Alindra Setya Ardana tanpa generasi AI.",
    en: "Written manually by Alindra Setya Ardana without AI text generation.",
  } as Bi,
  minRead: { id: "mnt baca", en: "min read" } as Bi,
  tocTitle: { id: "Daftar Isi", en: "Table of Contents" } as Bi,
  backToBlog: { id: "Kembali ke Blog", en: "Back to Blog" } as Bi,
  emptyState: {
    id: "Belum ada artikel yang cocok dengan filter ini.",
    en: "No articles match the current filter.",
  } as Bi,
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
  blog: "/blog",
  buku: "/buku",
  proyek: "/proyek",
  about: "/about",
  kontak: "/about#contact",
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
