import { Language } from './translations';

export type ProjectCategory = 'software' | 'hardware' | 'media';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  categoryLabel: string;
  span: 'wide' | 'compact';
  year: string;
  role: string;
  summary: string;
  overview: string;
  architecture: string;
  outcome: string;
  tools: string[];
  linkUrl: string;
  linkLabel: string;
  imagePath?: string;
  imageAlt: string;
  imagePosition?: 'center' | 'top';
  keywords: string[];
}

export const PORTFOLIO_PROJECTS_EN: ProjectItem[] = [
  {
    id: 'hydroscan',
    title: 'Hydroscan',
    tagline: 'River plastic vision concept',
    category: 'software',
    categoryLabel: 'Software & Vision',
    span: 'wide',
    year: '2026',
    role: 'Concept & Vision Lead · School Innovation Team',
    summary:
      'Computer-vision concept for detecting floating plastic waste across river corridors.',
    overview:
      'Developed alongside a school innovation team at Attaufiq Senior High School, Hydroscan explores how low-cost camera pipelines can monitor river surfaces in Sumatra and flag plastic debris clusters before they reach downstream waterways.',
    architecture:
      'Python computer-vision prototyping paired with TypeScript telemetry views, structured detection regions, and lightweight frame sampling tuned for accessible field hardware.',
    outcome:
      'Serves as a practical environmental engineering showcase bridging school innovation teamwork with real-world visual recognition workflows.',
    tools: ['Python', 'Computer Vision', 'TypeScript', 'React'],
    linkUrl: 'https://github.com/heyyzulmi',
    linkLabel: 'View on GitHub',
    imagePath: '/src/assets/images/pexels_9806669_river.jpg',
    imageAlt: 'Turbulent river current carrying floating plastic bottles and debris',
    keywords: ['hydroscan', 'ai', 'river', 'plastic', 'vision', 'python', 'innovation'],
  },
  {
    id: 'second-brain',
    title: 'Second Brain',
    tagline: 'Tauri v2 macOS quick-capture',
    category: 'software',
    categoryLabel: 'Desktop App',
    span: 'compact',
    year: '2026',
    role: 'Solo Builder',
    summary:
      'Tauri v2 macOS quick-capture utility turning raw thoughts into structured Obsidian notes via JSON schemas.',
    overview:
      'Built to eliminate friction between fleeting ideas and an organized Obsidian vault. A lightweight global hotkey summons a translucent desktop capture bar that classifies notes cleanly without breaking focus.',
    architecture:
      'Tauri v2 native shell paired with a React + TypeScript interface and Gemini structured JSON schema parsing to guarantee predictable markdown frontmatter and file routing.',
    outcome:
      'Sub-second launch footprint on macOS with zero manual formatting steps between capture and local vault storage.',
    tools: ['Tauri v2', 'TypeScript', 'React', 'Gemini JSON Schema', 'Obsidian'],
    linkUrl: 'https://github.com/heyyzulmi',
    linkLabel: 'View on GitHub',
    imagePath: '/src/assets/images/pexels_2473183_desk.jpg',
    imageAlt: 'Laptop illuminated in a dark minimal desktop workspace',
    keywords: ['second brain', 'tauri', 'macos', 'obsidian', 'json', 'typescript', 'notes'],
  },
  {
    id: 'esp8266-bench',
    title: 'Ultrasonic & ESP8266 Bench',
    tagline: 'Nano, HC-SR04 & I2C LCD rigs',
    category: 'hardware',
    categoryLabel: 'Embedded Hardware',
    span: 'compact',
    year: '2025',
    role: 'Electronics Prototyping',
    summary:
      'Breadboard sensor rigs pairing Arduino Nano and WeMos D1 R2 microcontrollers with ultrasonic ranging and I2C LCD readouts.',
    overview:
      'Hands-on embedded experimentation focused on deterministic sensor polling, clean breadboard wiring, and immediate physical feedback on 16x2 character displays.',
    architecture:
      'C++ firmware flashed to Arduino Nano and WeMos D1 / D1 R2 (ESP8266) boards, driving HC-SR04 pulse-echo timing and I2C-bridged 16x2 LCD output modules.',
    outcome:
      'Reliable short-range distance measurement and Wi-Fi telemetry testbeds supporting school electronics and monitoring tasks.',
    tools: ['C++', 'Arduino Nano', 'WeMos D1 R2 (ESP8266)', 'HC-SR04', '16x2 I2C LCD'],
    linkUrl: 'https://github.com/heyyzulmi',
    linkLabel: 'View on GitHub',
    imagePath: '/src/assets/images/pexels_35673120_arduino.jpg',
    imageAlt: 'Arduino microcontroller board and electronic sensor modules on workbench',
    keywords: ['arduino', 'nano', 'wemos', 'esp8266', 'hc-sr04', 'ultrasonic', 'lcd', 'i2c', 'c++'],
  },
  {
    id: 'pucuk-rebung-canvas',
    title: 'Pucuk Rebung & Calligraphy',
    tagline: 'Acrylic pour & Jambi batik art',
    category: 'media',
    categoryLabel: 'Mixed-Media Canvas',
    span: 'wide',
    year: '2025',
    role: 'Fine Artist',
    summary:
      'Mixed-media canvases uniting fluid acrylic pour textures, Arabic calligraphy, and Jambi Pucuk Rebung batik geometry.',
    overview:
      'A personal visual series rooted in Jambi heritage. Fluid obsidian acrylic pours establish organic motion across the canvas before structured Pucuk Rebung triangular motifs and calligraphic brushwork anchor the composition.',
    architecture:
      'Layered physical workflow combining high-flow acrylic pours, palette knife relief texture, metallic copper/orange detail work, and precision paint markers.',
    outcome:
      'Connects regional Sumatran visual identity with contemporary dark-ground gallery contrast.',
    tools: ['Acrylic Pour', 'Palette Knife', 'Arabic Calligraphy', 'Pucuk Rebung Batik'],
    linkUrl: 'https://instagram.com/heyyzulmi',
    linkLabel: 'View on Instagram',
    imagePath: '/src/assets/images/pexels_14595972_art2.jpg',
    imageAlt: 'Close-up of dark and warm orange fluid acrylic pour texture on canvas',
    keywords: ['painting', 'canvas', 'calligraphy', 'jambi', 'pucuk rebung', 'batik', 'acrylic'],
  },
  {
    id: 'resolve-blender-lab',
    title: 'Fusion & 3D Studies',
    tagline: 'DaVinci Resolve 21 & Blender',
    category: 'media',
    categoryLabel: 'Video & 3D',
    span: 'compact',
    year: '2026',
    role: 'Editor, Compositor & 3D Modeler',
    summary:
      'Node-based compositing trees in DaVinci Resolve Studio 21 alongside Blender 3D geometry and RAW photo grading.',
    overview:
      'Media production spanning OSIS publication work and independent visual experiments—moving from RAW capture and Lightroom grading into multi-pass Fusion node graphs and 3D scene studies.',
    architecture:
      'DaVinci Resolve Studio 21 timeline and Fusion node compositing paired with Blender mesh modeling, Adobe Lightroom RAW processing, and Photoshop retouching.',
    outcome:
      'Cohesive visual storytelling for Attaufiq OSIS Media dan Publikasi deliverables and personal creative direction.',
    tools: ['DaVinci Resolve 21', 'Fusion Nodes', 'Blender', 'Lightroom', 'Photoshop'],
    linkUrl: 'https://instagram.com/heyyzulmi',
    linkLabel: 'View on Instagram',
    imagePath: '/src/assets/images/pexels_3379937_video.jpg',
    imageAlt: 'Filmmaker operating a cinema camera rig with external monitor in dark studio',
    imagePosition: 'top',
    keywords: ['davinci', 'resolve', 'fusion', 'blender', '3d', 'lightroom', 'photoshop', 'video'],
  },
  {
    id: 'desktop-ui-systems',
    title: 'Desktop Ricing & Grids',
    tagline: 'Waybar, Zebar, SDDM & Figma',
    category: 'software',
    categoryLabel: 'UI & Environments',
    span: 'wide',
    year: '2025',
    role: 'System Customizer & UI Designer',
    summary:
      'Minimalist grid layouts in Figma and Canva paired with custom Windows and Linux environments using Zebar, Waybar, and SDDM.',
    overview:
      'Bridges everyday operating-system ergonomics with editorial interface design. Both desktop shells and publication infographics prioritize calm matte surfaces, strict grid alignment, and low visual noise.',
    architecture:
      'Declarative Waybar and Zebar status bar configurations, custom SDDM greeter styling, and modular typographic grid systems authored in Figma and Canva.',
    outcome:
      'Consistent, distraction-free workspaces tailored for daily C++, Python, and TypeScript development.',
    tools: ['Waybar', 'Zebar', 'SDDM', 'Figma', 'Canva', 'VS Code', 'Homebrew'],
    linkUrl: 'https://github.com/heyyzulmi',
    linkLabel: 'View on GitHub',
    imagePath: '/src/assets/images/pexels_546819_code.jpg',
    imageAlt: 'Dark code editor interface displayed on a laptop monitor',
    keywords: ['waybar', 'zebar', 'sddm', 'linux', 'windows', 'figma', 'canva', 'ui', 'ricing'],
  },
];

export const PORTFOLIO_PROJECTS_ID: ProjectItem[] = [
  {
    id: 'hydroscan',
    title: 'Hydroscan',
    tagline: 'Konsep visi deteksi plastik sungai',
    category: 'software',
    categoryLabel: 'Perangkat Lunak & Visi',
    span: 'wide',
    year: '2026',
    role: 'Konsep & Pemimpin Visi · Tim Inovasi Sekolah',
    summary:
      'Konsep visi komputer untuk mendeteksi limbah plastik mengapung di sepanjang koridor sungai.',
    overview:
      'Dikembangkan bersama tim inovasi sekolah di SMA Attaufiq, Hydroscan mengeksplorasi bagaimana alur kamera berbiaya rendah dapat memantau permukaan sungai di Sumatra dan menandai tumpukan sampah plastik sebelum terbawa ke hilir.',
    architecture:
      'Prototipe visi komputer Python yang dipadukan dengan tampilan telemetri TypeScript, area deteksi terstruktur, dan pengambilan sampel frame ringan yang disesuaikan untuk perangkat lapangan yang terjangkau.',
    outcome:
      'Menjadi karya percontohan rekayasa lingkungan praktis yang menjembatani kerja tim inovasi sekolah dengan alur pengenalan visual di dunia nyata.',
    tools: ['Python', 'Computer Vision', 'TypeScript', 'React'],
    linkUrl: 'https://github.com/heyyzulmi',
    linkLabel: 'Lihat di GitHub',
    imagePath: '/src/assets/images/pexels_9806669_river.jpg',
    imageAlt: 'Arus sungai deras yang membawa botol dan sampah plastik mengapung',
    keywords: ['hydroscan', 'ai', 'sungai', 'river', 'plastik', 'plastic', 'visi', 'python', 'inovasi'],
  },
  {
    id: 'second-brain',
    title: 'Second Brain',
    tagline: 'Utilitas catat cepat macOS Tauri v2',
    category: 'software',
    categoryLabel: 'Aplikasi Desktop',
    span: 'compact',
    year: '2026',
    role: 'Pengembang Mandiri',
    summary:
      'Utilitas catat cepat macOS berbasis Tauri v2 yang mengubah gagasan mentah menjadi catatan Obsidian terstruktur melalui skema JSON.',
    overview:
      'Dibuat untuk menghilangkan hambatan antara ide spontan dan brankas Obsidian yang rapi. Pintasan keyboard global yang ringan memunculkan bilah tangkap transparan untuk mengklasifikasikan catatan tanpa mengganggu fokus.',
    architecture:
      'Shell native Tauri v2 yang dipadukan dengan antarmuka React + TypeScript serta penguraian skema JSON terstruktur Gemini guna memastikan frontmatter Markdown dan pengarsipan file selalu konsisten.',
    outcome:
      'Jejak peluncuran di bawah satu detik pada macOS tanpa langkah pemformatan manual antara pencatatan dan penyimpanan lokal.',
    tools: ['Tauri v2', 'TypeScript', 'React', 'Gemini JSON Schema', 'Obsidian'],
    linkUrl: 'https://github.com/heyyzulmi',
    linkLabel: 'Lihat di GitHub',
    imagePath: '/src/assets/images/pexels_2473183_desk.jpg',
    imageAlt: 'Laptop menyala di meja kerja minimalis bernuansa gelap',
    keywords: ['second brain', 'tauri', 'macos', 'obsidian', 'json', 'typescript', 'catatan'],
  },
  {
    id: 'esp8266-bench',
    title: 'Rangkaian Ultrasonik & ESP8266',
    tagline: 'Rakitan Nano, HC-SR04 & LCD I2C',
    category: 'hardware',
    categoryLabel: 'Perangkat Keras Tertanam',
    span: 'compact',
    year: '2025',
    role: 'Prototipe Elektronika',
    summary:
      'Rangkaian sensor breadboard yang memadukan mikrokontroler Arduino Nano dan WeMos D1 R2 dengan pengukur jarak ultrasonik dan layar LCD I2C.',
    overview:
      'Eksperimen sistem tertanam langsung yang berfokus pada pembacaan sensor yang presisi, perangkaian breadboard yang rapi, dan umpan balik fisik seketika pada layar karakter 16x2.',
    architecture:
      'Firmware C++ yang diunggah ke board Arduino Nano serta WeMos D1 / D1 R2 (ESP8266) untuk mengatur pewaktuan gema-pulsa HC-SR04 dan tampilan keluaran modul LCD 16x2 via I2C.',
    outcome:
      'Pengukuran jarak dekat yang andal dan perangkat uji telemetri Wi-Fi untuk mendukung tugas elektronika serta pemantauan di sekolah.',
    tools: ['C++', 'Arduino Nano', 'WeMos D1 R2 (ESP8266)', 'HC-SR04', 'LCD I2C 16x2'],
    linkUrl: 'https://github.com/heyyzulmi',
    linkLabel: 'Lihat di GitHub',
    imagePath: '/src/assets/images/pexels_35673120_arduino.jpg',
    imageAlt: 'Papan mikrokontroler Arduino dan modul sensor elektronik di meja kerja',
    keywords: ['arduino', 'nano', 'wemos', 'esp8266', 'hc-sr04', 'ultrasonik', 'lcd', 'i2c', 'c++'],
  },
  {
    id: 'pucuk-rebung-canvas',
    title: 'Pucuk Rebung & Kaligrafi',
    tagline: 'Tuang akrilik & seni batik Jambi',
    category: 'media',
    categoryLabel: 'Kanvas Media Campuran',
    span: 'wide',
    year: '2025',
    role: 'Perupa',
    summary:
      'Karya kanvas media campuran yang memadukan tekstur tuang akrilik cair, kaligrafi Arab, dan geometri batik Pucuk Rebung khas Jambi.',
    overview:
      'Seri karya visual pribadi yang berakar pada warisan budaya Jambi. Tuangan akrilik hitam obsidian menciptakan aliran organik di kanvas sebelum motif segitiga Pucuk Rebung dan sapuan kuas kaligrafi mengunci komposisi.',
    architecture:
      'Alur kerja fisik berlapis yang menggabungkan teknik fluid acrylic pour, tekstur relief pisau palet, detail tembaga/oranye metalik, serta spidol cat presisi.',
    outcome:
      'Menghubungkan identitas visual khas Sumatra dengan kontras galeri modern berlatar gelap.',
    tools: ['Tuang Akrilik', 'Pisau Palet', 'Kaligrafi Arab', 'Batik Pucuk Rebung'],
    linkUrl: 'https://instagram.com/heyyzulmi',
    linkLabel: 'Lihat di Instagram',
    imagePath: '/src/assets/images/pexels_14595972_art2.jpg',
    imageAlt: 'Detail tekstur cat tuang akrilik gelap dan oranye hangat di atas kanvas',
    keywords: ['lukisan', 'kanvas', 'kaligrafi', 'jambi', 'pucuk rebung', 'batik', 'akrilik'],
  },
  {
    id: 'resolve-blender-lab',
    title: 'Eksplorasi Fusion & 3D',
    tagline: 'DaVinci Resolve 21 & Blender',
    category: 'media',
    categoryLabel: 'Video & 3D',
    span: 'compact',
    year: '2026',
    role: 'Editor, Kompositor & Pemodel 3D',
    summary:
      'Susunan node compositing di DaVinci Resolve Studio 21 bersama pemodelan geometri 3D Blender dan pewarnaan foto RAW.',
    overview:
      'Produksi media yang mencakup publikasi OSIS hingga eksperimen visual mandiri—berawal dari pengambilan gambar RAW dan koreksi warna Lightroom hingga grafik node Fusion berlapis dan studi adegan 3D.',
    architecture:
      'Linimasa DaVinci Resolve Studio 21 dan komposisi node Fusion yang dipadukan dengan pemodelan mesh Blender, pemrosesan RAW Adobe Lightroom, serta penyuntingan Photoshop.',
    outcome:
      'Penyampaian visual yang padu untuk publikasi OSIS Media dan Publikasi SMA Attaufiq sekaligus arah kreatif pribadi.',
    tools: ['DaVinci Resolve 21', 'Fusion Nodes', 'Blender', 'Lightroom', 'Photoshop'],
    linkUrl: 'https://instagram.com/heyyzulmi',
    linkLabel: 'Lihat di Instagram',
    imagePath: '/src/assets/images/pexels_3379937_video.jpg',
    imageAlt: 'Pembuat film mengoperasikan rig kamera sinema dengan monitor eksternal di studio gelap',
    imagePosition: 'top',
    keywords: ['davinci', 'resolve', 'fusion', 'blender', '3d', 'lightroom', 'photoshop', 'video'],
  },
  {
    id: 'desktop-ui-systems',
    title: 'Kustomisasi Desktop & Grid',
    tagline: 'Waybar, Zebar, SDDM & Figma',
    category: 'software',
    categoryLabel: 'UI & Lingkungan Kerja',
    span: 'wide',
    year: '2025',
    role: 'Kustomisasi Sistem & Desainer UI',
    summary:
      'Tata letak grid minimalis di Figma dan Canva yang dipadukan dengan lingkungan desktop kustom Windows dan Linux memakai Zebar, Waybar, dan SDDM.',
    overview:
      'Menghubungkan ergonomi sistem operasi harian dengan desain antarmuka editorial. Baik lingkungan desktop maupun infografis publikasi mengutamakan permukaan matte yang tenang, keselarasan grid ketat, dan minim gangguan visual.',
    architecture:
      'Konfigurasi status bar deklaratif Waybar dan Zebar, tampilan greeter SDDM kustom, serta sistem grid tipografi modular yang dirancang di Figma dan Canva.',
    outcome:
      'Ruang kerja konsisten dan bebas distraksi yang dirancang khusus untuk pengembangan C++, Python, dan TypeScript sehari-hari.',
    tools: ['Waybar', 'Zebar', 'SDDM', 'Figma', 'Canva', 'VS Code', 'Homebrew'],
    linkUrl: 'https://github.com/heyyzulmi',
    linkLabel: 'Lihat di GitHub',
    imagePath: '/src/assets/images/pexels_546819_code.jpg',
    imageAlt: 'Antarmuka editor kode gelap yang tampil pada layar laptop',
    keywords: ['waybar', 'zebar', 'sddm', 'linux', 'windows', 'figma', 'canva', 'ui', 'kustomisasi'],
  },
];

export function getLocalizedProjects(lang: Language): ProjectItem[] {
  return lang === 'id' ? PORTFOLIO_PROJECTS_ID : PORTFOLIO_PROJECTS_EN;
}

export const PROFILE_DETAILS = {
  name: 'Zulmi',
  fullName: 'Zulmi Novelo Ceisyar',
  location: 'Kota Jambi, Jambi, Indonesia',
  school: 'Attaufiq Senior High School · Class X Ali bin Abi Thalib (Kurikulum Merdeka)',
  roles: 'OSIS Divisi Media dan Publikasi · Class co-Electric Monitor',
  aspiration:
    'Preparing for Informatics and Software Engineering at Institut Teknologi Bandung (STEI-K), alongside a long-term ambition in commercial aviation.',
  email: 'norlionxd@gmail.com',
  githubHandle: 'heyyzulmi',
  githubUrl: 'https://github.com/heyyzulmi',
  instagramHandle: '@heyyzulmi',
  instagramUrl: 'https://instagram.com/heyyzulmi',
};
