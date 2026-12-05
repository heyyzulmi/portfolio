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
  imagePath?: string;
  imageAlt: string;
  imagePosition?: 'center' | 'top';
  keywords: string[];
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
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
    imagePath: '/src/assets/images/pexels_546819_code.jpg',
    imageAlt: 'Dark code editor interface displayed on a laptop monitor',
    keywords: ['waybar', 'zebar', 'sddm', 'linux', 'windows', 'figma', 'canva', 'ui', 'ricing'],
  },
];

export const CRAFT_OVERVIEW = [
  {
    label: 'Software & Tools',
    value: 'C++ · Python · TypeScript · React · Tauri v2',
    detail: 'VS Code, Obsidian, Homebrew',
  },
  {
    label: 'Embedded Hardware',
    value: 'Arduino Nano · ESP8266 · HC-SR04',
    detail: 'WeMos D1 R2 & 16x2 I2C LCDs',
  },
  {
    label: 'Visual Media',
    value: 'DaVinci Resolve 21 · Blender · Figma',
    detail: 'Lightroom, Photoshop, Canva & Canvas Art',
  },
  {
    label: 'Academic Path',
    value: 'Attaufiq Senior High · Class X',
    detail: 'OSIS Media · Target: ITB STEI-K',
  },
];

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
