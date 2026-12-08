export type Language = 'en' | 'id';

export interface UiCopy {
  meta: {
    title: string;
  };
  nav: {
    route: string;
    work: string;
    about: string;
    primaryAria: string;
    mobileSectionsAria: string;
    mobileDialogAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    openCommandAria: string;
    langGroupAria: string;
    mobileLocation: string;
  };
  hero: {
    city: string;
    school: string;
    headline: string;
    bio: string;
    viewWork: string;
    copied: string;
    featured: string;
  };
  trajectory: {
    routeDistanceLabel: string;
    distanceText: string;
    replayLabel: string;
    replayAria: string;
    mapAria: string;
    sumatraLabel: string;
    javaLabel: string;
    stubSubtitle: string;
    passengerLabel: string;
    flightLabel: string;
    seatLabel: string;
    pointACode: string;
    pointASubtitle: string;
    pointBCode: string;
    pointBSubtitle: string;
  };
  work: {
    heading: string;
    filterAria: string;
    filters: {
      all: string;
      software: string;
      hardware: string;
      media: string;
    };
  };
  inspector: {
    closeLabel: string;
    closeAria: string;
    toolsLabel: string;
    overviewLabel: string;
    architectureLabel: string;
    outcomeLabel: string;
    previousFallback: string;
    nextFallback: string;
  };
  about: {
    heading: string;
    bio: string;
  };
  command: {
    dialogAria: string;
    searchAria: string;
    closeAria: string;
    placeholder: string;
    emptyPrefix: string;
    emptySuffix: string;
    groups: {
      projects: string;
      filters: string;
      about: string;
    };
    entries: {
      showAllLabel: string;
      showAllSub: string;
      showAllKw: string;
      softwareLabel: string;
      softwareSub: string;
      hardwareLabel: string;
      hardwareSub: string;
      mediaLabel: string;
      mediaSub: string;
      mediaKw: string;
      mapLabel: string;
      mapSub: string;
      mapKw: string;
      aboutLabel: string;
      aboutSub: string;
      aboutKw: string;
      copyEmailPrefix: string;
      copyEmailSub: string;
      copyEmailKw: string;
      githubSub: string;
      instagramSub: string;
      switchLangLabel: string;
      switchLangSub: string;
      switchLangKw: string;
    };
    footerNavHint: string;
    footerEscHint: string;
  };
  toast: {
    copiedPrefix: string;
    copiedSuffix: string;
  };
}

export const UI_COPY: Record<Language, UiCopy> = {
  en: {
    meta: {
      title: 'Zulmi — Software, Hardware & Visual Media',
    },
    nav: {
      route: 'Route',
      work: 'Work',
      about: 'About',
      primaryAria: 'Primary navigation',
      mobileSectionsAria: 'Mobile sections',
      mobileDialogAria: 'Mobile navigation',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      openCommandAria: 'Open command palette',
      langGroupAria: 'Select language',
      mobileLocation: 'Kota Jambi · Indonesia',
    },
    hero: {
      city: 'Kota Jambi',
      school: 'Attaufiq Senior High',
      headline: 'Code, hardware, and visual media.',
      bio: 'Zulmi — tenth-grade builder crafting Tauri apps, ESP8266 prototypes, and mixed-media visuals toward ITB STEI-K.',
      viewWork: 'View Work',
      copied: 'Copied',
      featured: 'Featured',
    },
    trajectory: {
      routeDistanceLabel: 'Jambi to Bandung',
      distanceText: '~735 km',
      replayLabel: 'Replay',
      replayAria: 'Replay flight path animation',
      mapAria: 'Dark mode map showing the flight path from Jambi in Sumatra to Bandung in West Java',
      sumatraLabel: 'SUMATRA',
      javaLabel: 'JAVA',
      stubSubtitle: 'Boarding Pass',
      passengerLabel: 'Passenger',
      flightLabel: 'Flight',
      seatLabel: 'Seat',
      pointACode: 'Point A',
      pointASubtitle: 'Current Base',
      pointBCode: 'Point B',
      pointBSubtitle: 'Target - ITB STEI-K',
    },
    work: {
      heading: 'Selected Work',
      filterAria: 'Filter projects by discipline',
      filters: {
        all: 'All',
        software: 'Software',
        hardware: 'Hardware',
        media: 'Media',
      },
    },
    inspector: {
      closeLabel: 'Close',
      closeAria: 'Close project inspector',
      toolsLabel: 'Tools & Materials',
      overviewLabel: 'Overview',
      architectureLabel: 'Architecture & Craft',
      outcomeLabel: 'Outcome',
      previousFallback: 'Previous',
      nextFallback: 'Next',
    },
    about: {
      heading: 'About Zulmi',
      bio: '10th-grade student at Attaufiq Senior High School in Kota Jambi (OSIS Media & Publication · co-Electric Monitor), aiming for Informatics at ITB STEI-K and commercial aviation.',
    },
    command: {
      dialogAria: 'Portfolio command palette',
      searchAria: 'Search command palette',
      closeAria: 'Close command palette',
      placeholder: 'Search projects, tools, filters, or contact actions...',
      emptyPrefix: 'No matching projects or actions found for ',
      emptySuffix: '.',
      groups: {
        projects: 'Projects',
        filters: 'Filters & Sections',
        about: 'About',
      },
      entries: {
        showAllLabel: 'Show All Work',
        showAllSub: 'Reset discipline filter in Bento Grid',
        showAllKw: 'all work reset filter bento',
        softwareLabel: 'Filter: Software Projects',
        softwareSub: 'Hydroscan, Second Brain, Desktop Ricing',
        hardwareLabel: 'Filter: Embedded Hardware',
        hardwareSub: 'Arduino Nano, ESP8266, HC-SR04, I2C LCD',
        mediaLabel: 'Filter: Creative Media & Art',
        mediaSub: 'DaVinci Resolve 21, Blender, Acrylic & Calligraphy',
        mediaKw: 'media art davinci blender figma painting calligraphy jambi',
        mapLabel: 'Jump to Flight Map (Jambi → Bandung)',
        mapSub: 'Indonesia trajectory from Jambi to ITB Bandung',
        mapKw: 'map indonesia flight jambi bandung itb route trajectory',
        aboutLabel: 'Jump to About',
        aboutSub: 'Attaufiq Senior High School · Jambi · Contact links',
        aboutKw: 'about contact background jambi attaufiq osis itb stei-k zulmi',
        copyEmailPrefix: 'Copy Email',
        copyEmailSub: 'Copy direct email address to clipboard',
        copyEmailKw: 'about email mail contact norlion norlionxd copy',
        githubSub: 'Open GitHub profile in a new tab',
        instagramSub: 'Open Instagram profile in a new tab',
        switchLangLabel: 'Switch Language: Bahasa Indonesia',
        switchLangSub: 'Translate the interface to Indonesian (ID)',
        switchLangKw: 'language bahasa indonesia translate id en switch',
      },
      footerNavHint: '↑↓ navigate · ↵ select',
      footerEscHint: 'ESC close',
    },
    toast: {
      copiedPrefix: 'Copied',
      copiedSuffix: 'to clipboard',
    },
  },
  id: {
    meta: {
      title: 'Zulmi — Perangkat Lunak, Perangkat Keras & Media Visual',
    },
    nav: {
      route: 'Rute',
      work: 'Karya',
      about: 'Tentang',
      primaryAria: 'Navigasi utama',
      mobileSectionsAria: 'Bagian halaman',
      mobileDialogAria: 'Menu navigasi',
      openMenuAria: 'Buka menu navigasi',
      closeMenuAria: 'Tutup menu navigasi',
      openCommandAria: 'Buka palet perintah',
      langGroupAria: 'Pilih bahasa',
      mobileLocation: 'Kota Jambi · Indonesia',
    },
    hero: {
      city: 'Kota Jambi',
      school: 'SMA Attaufiq',
      headline: 'Kode, perangkat keras, dan media visual.',
      bio: 'Zulmi — siswa kelas sepuluh yang merancang aplikasi Tauri, prototipe ESP8266, serta karya media campuran menuju ITB STEI-K.',
      viewWork: 'Lihat Karya',
      copied: 'Tersalin',
      featured: 'Unggulan',
    },
    trajectory: {
      routeDistanceLabel: 'Jambi ke Bandung',
      distanceText: '~735 km',
      replayLabel: 'Putar Ulang',
      replayAria: 'Putar ulang animasi rute penerbangan',
      mapAria: 'Peta mode gelap yang menampilkan rute penerbangan dari Jambi di Sumatra menuju Bandung di Jawa Barat',
      sumatraLabel: 'SUMATRA',
      javaLabel: 'JAWA',
      stubSubtitle: 'Kartu Naik',
      passengerLabel: 'Penumpang',
      flightLabel: 'Penerbangan',
      seatLabel: 'Kursi',
      pointACode: 'Titik A',
      pointASubtitle: 'Lokasi Saat Ini',
      pointBCode: 'Titik B',
      pointBSubtitle: 'Target - ITB STEI-K',
    },
    work: {
      heading: 'Karya Pilihan',
      filterAria: 'Saring proyek berdasarkan bidang',
      filters: {
        all: 'Semua',
        software: 'Perangkat Lunak',
        hardware: 'Perangkat Keras',
        media: 'Media',
      },
    },
    inspector: {
      closeLabel: 'Tutup',
      closeAria: 'Tutup detail proyek',
      toolsLabel: 'Alat & Bahan',
      overviewLabel: 'Ringkasan',
      architectureLabel: 'Arsitektur & Pembuatan',
      outcomeLabel: 'Hasil',
      previousFallback: 'Sebelumnya',
      nextFallback: 'Berikutnya',
    },
    about: {
      heading: 'Tentang Zulmi',
      bio: 'Siswa kelas 10 di SMA Attaufiq Kota Jambi (OSIS Divisi Media & Publikasi · Koordinator Listrik Kelas), yang mempersiapkan diri menuju Teknik Informatika di ITB STEI-K serta bercita-cita di dunia penerbangan komersial.',
    },
    command: {
      dialogAria: 'Palet perintah portofolio',
      searchAria: 'Cari di palet perintah',
      closeAria: 'Tutup palet perintah',
      placeholder: 'Cari proyek, alat, filter, atau tautan kontak...',
      emptyPrefix: 'Tidak ada proyek atau aksi yang cocok untuk ',
      emptySuffix: '.',
      groups: {
        projects: 'Proyek',
        filters: 'Filter & Bagian',
        about: 'Tentang',
      },
      entries: {
        showAllLabel: 'Tampilkan Semua Karya',
        showAllSub: 'Atur ulang filter bidang di grid karya',
        showAllKw: 'semua karya reset filter all work bento',
        softwareLabel: 'Filter: Perangkat Lunak',
        softwareSub: 'Hydroscan, Second Brain, Kustomisasi Desktop',
        hardwareLabel: 'Filter: Perangkat Keras Tertanam',
        hardwareSub: 'Arduino Nano, ESP8266, HC-SR04, LCD I2C',
        mediaLabel: 'Filter: Media Kreatif & Seni',
        mediaSub: 'DaVinci Resolve 21, Blender, Akrilik & Kaligrafi',
        mediaKw: 'media seni art davinci blender figma lukisan kaligrafi jambi',
        mapLabel: 'Buka Peta Penerbangan (Jambi → Bandung)',
        mapSub: 'Lintasan rute Indonesia dari Jambi ke ITB Bandung',
        mapKw: 'peta map indonesia penerbangan flight jambi bandung itb rute',
        aboutLabel: 'Buka Bagian Tentang',
        aboutSub: 'SMA Attaufiq · Kota Jambi · Tautan kontak',
        aboutKw: 'tentang about kontak contact latar belakang jambi attaufiq osis itb stei-k zulmi',
        copyEmailPrefix: 'Salin Email',
        copyEmailSub: 'Salin alamat email langsung ke papan klip',
        copyEmailKw: 'tentang email mail kontak norlion norlionxd salin copy',
        githubSub: 'Buka profil GitHub di tab baru',
        instagramSub: 'Buka profil Instagram di tab baru',
        switchLangLabel: 'Ganti Bahasa: English',
        switchLangSub: 'Ubah bahasa antarmuka ke Inggris (EN)',
        switchLangKw: 'bahasa language english indonesia terjemah translate en id',
      },
      footerNavHint: '↑↓ navigasi · ↵ pilih',
      footerEscHint: 'ESC tutup',
    },
    toast: {
      copiedPrefix: 'Tersalin',
      copiedSuffix: 'ke papan klip',
    },
  },
};
