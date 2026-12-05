/**
 * ProWedding.id Authentic Brand Design Tokens & Exact Voiceover Beat Map
 * Extracted directly from https://prowedding.id, /demo/invicraft, and /demo/danaswara
 */

export const PW_FPS = 30;
export const PW_WIDTH = 1080;
export const PW_HEIGHT = 1920;
export const PW_TOTAL_FRAMES = 2004; // 66.80s (65.41s VO + 1.39s lush wedding outro tail)

export const PW_COLORS = {
  ivory: '#FAF7F2',
  ivoryDeep: '#F2EBE0',
  creamCard: '#FFFDF9',
  linenBorder: '#E2D6C3',
  espresso: '#1E1B18',
  espressoSoft: '#352F29',
  taupe: '#5C544D',
  muted: '#857B71',
  goldDark: '#6E5618',      // Exact prowedding.id primary CTA antique bronze-gold
  goldMid: '#BF9E4E',       // Exact prowedding.id metallic champagne gold
  goldLight: '#E8D5A3',     // Warm champagne highlight
  goldGlow: '#FFEECE',      // Soft sunlight halo
  oliveDeep: '#2E3C2B',     // Exact prowedding.id botanical olive
  sage: '#8B9A80',          // Exact prowedding.id sage accent
  sageWash: '#EDF2EE',
  waGreen: '#25D366',
  waDark: '#128C7E',
} as const;

/**
 * Exact frame spans locked to ElevenLabs voiceover silence pauses (30fps)
 */
export const SCENES = {
  s1Hook:      { from: 0,    end: 156  }, // 0.00s - 5.20s  ("Eh, buat kamu yang lagi mempersiapkan pernikahan...")
  s2Relief:    { from: 156,  end: 266  }, // 5.20s - 8.85s  ("Sekarang bikin undangan pernikahan nggak harus ribet, lho.")
  s3Brand:     { from: 266,  end: 474  }, // 8.85s - 15.80s ("Kenalin, Prowedding.id! Platform undangan digital...")
  s4Themes:    { from: 474,  end: 670  }, // 15.80s - 22.35s ("Di sini tersedia banyak pilihan desain yang elegan...")
  s5Features1: { from: 670,  end: 1010 }, // 22.35s - 33.65s ("Mau masukin foto prewedding? Bisa! Lagu, Love Story, Maps...")
  s6Features2: { from: 1010, end: 1260 }, // 33.65s - 42.00s ("Bahkan, tamu undangan juga bisa RSVP, ucapan, amplop digital.")
  s7Steps:     { from: 1260, end: 1492 }, // 42.00s - 49.75s ("Cara buatnya gampang banget. Pilih tema, lengkapi data, WA.")
  s8Pricing:   { from: 1492, end: 1724 }, // 49.75s - 57.45s ("Dan yang paling menarik, mulai dari Rp 35.000, aktif selamanya!")
  s9Cta:       { from: 1724, end: 2004 }, // 57.45s - 66.80s ("Yuk, bikin undangan... Langsung kunjungi Prowedding.id!")
} as const;

export interface CaptionBeat {
  startSec: number;
  endSec: number;
  text: string;
  highlight?: string;
}

/**
 * Frame-locked editorial TikTok captions matched to the exact spoken phrases
 */
export const CAPTIONS: CaptionBeat[] = [
  { startSec: 0.05,  endSec: 2.85,  text: 'Lagi mempersiapkan pernikahan?', highlight: 'pernikahan?' },
  { startSec: 2.90,  endSec: 5.15,  text: 'Sini deh, aku kasih rekomendasi spesial!', highlight: 'rekomendasi' },
  { startSec: 5.30,  endSec: 8.75,  text: 'Bikin undangan sekarang nggak harus ribet.', highlight: 'nggak harus ribet.' },
  { startSec: 8.95,  endSec: 10.95, text: 'Kenalin, Prowedding.id!', highlight: 'Prowedding.id!' },
  { startSec: 11.00, endSec: 15.65, text: 'Undangan digital yang bikin momen spesial makin berkesan.', highlight: 'makin berkesan.' },
  { startSec: 15.95, endSec: 19.20, text: 'Banyak pilihan desain yang elegan...', highlight: 'elegan...' },
  { startSec: 19.25, endSec: 22.30, text: 'Bisa disesuaikan dengan selera kamu & pasangan.', highlight: 'kamu & pasangan.' },
  { startSec: 22.45, endSec: 26.60, text: 'Mau masukin foto prewedding? Bisa!', highlight: 'foto prewedding?' },
  { startSec: 26.70, endSec: 28.60, text: 'Tambahin lagu favorit kalian,', highlight: 'lagu favorit' },
  { startSec: 28.65, endSec: 30.80, text: 'cerita perjalanan cinta kalian,', highlight: 'perjalanan cinta' },
  { startSec: 30.85, endSec: 33.65, text: 'sampai lokasi langsung ke Google Maps. Semuanya ada!', highlight: 'Google Maps.' },
  { startSec: 33.75, endSec: 37.95, text: 'Tamu bisa konfirmasi kehadiran (RSVP) online,', highlight: 'konfirmasi kehadiran' },
  { startSec: 38.00, endSec: 41.95, text: 'kirim ucapan & hadiah lewat amplop digital.', highlight: 'amplop digital.' },
  { startSec: 42.10, endSec: 44.70, text: 'Cara buatnya juga gampang banget!', highlight: 'gampang banget!' },
  { startSec: 44.75, endSec: 49.65, text: 'Pilih tema, lengkapi data & siap sebar via WhatsApp.', highlight: 'via WhatsApp.' },
  { startSec: 49.85, endSec: 51.60, text: 'Dan yang paling menarik...', highlight: 'paling menarik...' },
  { startSec: 51.65, endSec: 54.85, text: 'Harganya mulai dari Rp 35.000 saja!', highlight: 'Rp 35.000' },
  { startSec: 54.90, endSec: 57.45, text: 'Sekali bayar & aktif selamanya!', highlight: 'aktif selamanya!' },
  { startSec: 57.55, endSec: 62.45, text: 'Yuk bikin undangan praktis, elegan & berkesan.', highlight: 'praktis, elegan & berkesan.' },
  { startSec: 62.50, endSec: 66.20, text: 'Langsung kunjungi Prowedding.id sekarang!', highlight: 'Prowedding.id' },
];
