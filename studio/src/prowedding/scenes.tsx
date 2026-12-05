import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  Camera,
  Check,
  Gift,
  Heart,
  MapPin,
  MessageCircleHeart,
  Music,
  Palette,
  Send,
  Sparkles,
  UserCheck,
  FileEdit,
} from 'lucide-react';
import { STUDIO_FONTS } from '../lib/fonts';
import { CURVES, easedRange, springProgress } from '../lib/motion';
import { AtelierBackdrop, CouturePhone, FeatureBadge, MaskedText } from './components';
import { PW_COLORS } from './tokens';

/**
 * Shared directional exit glide so EVERY scene exits mid-motion along our film's upward current.
 */
function useExitLift(durationInFrames: number, exitFrames = 11): { y: number; opacity: number; scale: number } {
  const frame = useCurrentFrame();
  const start = Math.max(0, durationInFrames - exitFrames);
  if (frame < start) return { y: 0, opacity: 1, scale: 1 };
  const t = easedRange(frame, start, durationInFrames, 0, 1, CURVES.swiftIn);
  return {
    y: -t * 110,
    opacity: 1 - t * 0.85,
    scale: 1 - t * 0.03,
  };
}

/**
 * Shared persistent subtle brand header pill (top safe zone y=120px)
 */
const TopAtelierMark: React.FC<{ dark?: boolean; label?: string }> = ({ dark = false, label = 'PROWEDDING.ID' }) => (
  <div
    style={{
      position: 'absolute',
      top: 108,
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center',
      zIndex: 30,
      pointerEvents: 'none',
    }}
  >
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 24px',
        borderRadius: 999,
        backgroundColor: dark ? 'rgba(255,253,249,0.08)' : 'rgba(255,253,249,0.88)',
        border: `1px solid ${dark ? 'rgba(232,213,163,0.3)' : PW_COLORS.linenBorder}`,
        boxShadow: '0 8px 24px rgba(30,27,24,0.06)',
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: 99,
          backgroundColor: dark ? PW_COLORS.goldLight : PW_COLORS.goldDark,
        }}
      />
      <span
        style={{
          fontFamily: STUDIO_FONTS.sans,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '0.18em',
          color: dark ? PW_COLORS.goldLight : PW_COLORS.goldDark,
        }}
      >
        {label}
      </span>
    </div>
  </div>
);

/* ============================================================================
 * SCENE 1 (0.00s - 5.20s | 156f): ROMANTIC EDITORIAL HOOK
 * VO: "Eh, buat kamu yang lagi mempersiapkan pernikahan, sini deh, aku mau kasih rekomendasi!"
 * ========================================================================== */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useExitLift(156);

  // Arch-framed real prewedding photos fanning open like fine stationery
  const centerCard = springProgress(frame, fps, 8, 'editorial');
  const leftCard = springProgress(frame, fps, 20, 'editorial');
  const rightCard = springProgress(frame, fps, 28, 'editorial');
  const badgePop = springProgress(frame, fps, 86, 'snappy'); // hits right on "aku mau kasih rekomendasi!"

  // Continuous gentle editorial dolly-in across the entire 5.2s opening
  const dolly = easedRange(frame, 0, 156, 0.96, 1.03, CURVES.quartOut);

  return (
    <AbsoluteFill>
      <AtelierBackdrop showFlorals showKayon kayonOpacity={0.05} />
      <TopAtelierMark label="WEDDING ATELIER · REKOMENDASI" />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          transform: `translate3d(0, ${exit.y}px, 0) scale(${dolly * exit.scale})`,
          opacity: exit.opacity,
          paddingTop: 215,
        }}
      >
        {/* Romantic script eyebrow */}
        <MaskedText
          delay={2}
          style={{
            fontFamily: STUDIO_FONTS.script,
            fontSize: 56,
            color: PW_COLORS.goldDark,
            textAlign: 'center',
            lineHeight: 1.1,
          }}
        >
          Untuk Calon Pengantin
        </MaskedText>

        {/* Main editorial serif hook */}
        <MaskedText
          delay={8}
          style={{
            fontFamily: STUDIO_FONTS.playfair,
            fontSize: 78,
            fontWeight: 600,
            color: PW_COLORS.espresso,
            textAlign: 'center',
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
            marginTop: 6,
            padding: '0 70px',
          }}
        >
          Lagi Siapin
        </MaskedText>
        <MaskedText
          delay={15}
          style={{
            fontFamily: STUDIO_FONTS.playfair,
            fontSize: 88,
            fontWeight: 500,
            fontStyle: 'italic',
            color: PW_COLORS.goldDark,
            textAlign: 'center',
            lineHeight: 1.06,
            letterSpacing: '-0.02em',
          }}
        >
          Pernikahan?
        </MaskedText>

        {/* Gold editorial hairline divider */}
        <div
          style={{
            width: easedRange(frame, 18, 52, 0, 180, CURVES.expoOut),
            height: 2,
            backgroundColor: PW_COLORS.goldMid,
            marginTop: 24,
            marginBottom: 42,
          }}
        />

        {/* Real Prewedding Photo Arch Triptych (from demo/invicraft & demo/danaswara!) */}
        <div style={{ position: 'relative', width: 920, height: 760, display: 'flex', justifyContent: 'center' }}>
          {/* Left tilted Javanese couple photo (danaswara_gal1.jpg) */}
          <div
            style={{
              position: 'absolute',
              left: 36,
              top: 115,
              width: 315,
              height: 440,
              borderRadius: '160px 160px 24px 24px',
              padding: 10,
              backgroundColor: PW_COLORS.creamCard,
              border: `1.5px solid ${PW_COLORS.linenBorder}`,
              boxShadow: '0 24px 54px rgba(30,27,24,0.14)',
              transform: `translate3d(${(1 - leftCard) * -90}px, ${(1 - leftCard) * 70}px, 0) rotate(${-10 + easedRange(frame, 0, 156, -1.5, 1.5)}deg)`,
              opacity: leftCard,
            }}
          >
            <Img
              src={staticFile('prowedding/photos/danaswara_gal1.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '150px 150px 16px 16px' }}
            />
          </div>

          {/* Right tilted pine-forest couple photo (invicraft_gal2.jpg) */}
          <div
            style={{
              position: 'absolute',
              right: 36,
              top: 130,
              width: 315,
              height: 440,
              borderRadius: '160px 160px 24px 24px',
              padding: 10,
              backgroundColor: PW_COLORS.creamCard,
              border: `1.5px solid ${PW_COLORS.linenBorder}`,
              boxShadow: '0 24px 54px rgba(30,27,24,0.14)',
              transform: `translate3d(${(1 - rightCard) * 90}px, ${(1 - rightCard) * 70}px, 0) rotate(${9 + easedRange(frame, 0, 156, 1.5, -1.5)}deg)`,
              opacity: rightCard,
            }}
          >
            <Img
              src={staticFile('prowedding/photos/invicraft_gal2.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '150px 150px 16px 16px' }}
            />
          </div>

          {/* Center Hero Arch Portrait (invicraft_cover.jpg) */}
          <div
            style={{
              position: 'relative',
              zIndex: 5,
              width: 420,
              height: 605,
              borderRadius: '215px 215px 28px 28px',
              padding: 14,
              backgroundColor: PW_COLORS.creamCard,
              border: `2px solid ${PW_COLORS.goldMid}`,
              boxShadow: '0 36px 76px rgba(30,27,24,0.2)',
              transform: `translate3d(0, ${(1 - centerCard) * 95}px, 0) scale(${0.92 + 0.08 * centerCard})`,
              opacity: centerCard,
            }}
          >
            <div style={{ width: '100%', height: '100%', borderRadius: '202px 202px 18px 18px', overflow: 'hidden', position: 'relative' }}>
              <Img
                src={staticFile('prowedding/photos/invicraft_cover.jpg')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${easedRange(frame, 0, 156, 1.02, 1.1, CURVES.quartOut)})`,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(30,27,24,0.52) 0%, rgba(30,27,24,0) 42%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 24,
                  left: 0,
                  right: 0,
                  textAlign: 'center',
                  color: '#FFFDF9',
                }}
              >
                <div style={{ fontFamily: STUDIO_FONTS.sans, fontSize: 15, letterSpacing: '0.24em', opacity: 0.9 }}>
                  THE WEDDING OF
                </div>
                <div style={{ fontFamily: STUDIO_FONTS.playfair, fontStyle: 'italic', fontSize: 38, marginTop: 2 }}>
                  Denis &amp; Davina
                </div>
              </div>
            </div>
          </div>

          {/* Recommendation Wax-Seal Style Pill popping in right on beat ("aku mau kasih rekomendasi!") */}
          <div
            style={{
              position: 'absolute',
              bottom: 62,
              zIndex: 12,
              transform: `translate3d(0, ${(1 - badgePop) * 34}px, 0) scale(${0.86 + 0.14 * badgePop})`,
              opacity: badgePop,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '16px 34px',
                borderRadius: 999,
                background: `linear-gradient(135deg, ${PW_COLORS.goldDark} 0%, #8C6D24 100%)`,
                color: '#FFFDF9',
                boxShadow: '0 18px 38px rgba(110,86,24,0.34)',
                fontFamily: STUDIO_FONTS.sans,
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              <Sparkles size={24} color={PW_COLORS.goldGlow} />
              <span>Rekomendasi Undangan Digital #1</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 2 (5.20s - 8.85s | 110f): EFFORTLESS RELIEF ("nggak harus ribet, lho.")
 * ========================================================================== */
export const Scene2Relief: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useExitLift(110);

  const strike = easedRange(frame, 16, 42, 0, 100, CURVES.expoOut);
  const phoneRise = springProgress(frame, fps, 24, 'editorial');
  const pillsFade = easedRange(frame, 30, 52, 1, 0.42, CURVES.quartOut);

  return (
    <AbsoluteFill>
      <AtelierBackdrop showFlorals floralOpacity={0.72} />
      <TopAtelierMark label="PRAKTIS · TANPA RIBET" />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          paddingTop: 215,
          transform: `translate3d(0, ${exit.y}px, 0) scale(${exit.scale})`,
          opacity: exit.opacity,
        }}
      >
        <MaskedText
          delay={0}
          style={{
            fontFamily: STUDIO_FONTS.playfair,
            fontSize: 70,
            fontWeight: 600,
            color: PW_COLORS.espresso,
            textAlign: 'center',
            lineHeight: 1.12,
            padding: '0 64px',
          }}
        >
          Bikin Undangan Kini
        </MaskedText>
        <MaskedText
          delay={7}
          style={{
            fontFamily: STUDIO_FONTS.playfair,
            fontSize: 76,
            fontStyle: 'italic',
            fontWeight: 500,
            color: PW_COLORS.goldDark,
            textAlign: 'center',
            lineHeight: 1.1,
          }}
        >
          Nggak Harus Ribet
        </MaskedText>

        {/* Old hassles softly crossed out with animated gold hairline */}
        <div
          style={{
            display: 'flex',
            gap: 18,
            marginTop: 34,
            opacity: pillsFade,
          }}
        >
          {['Cetak Mahal', 'Kirim Manual', 'Revisi Susah'].map((txt, idx) => (
            <div
              key={txt}
              style={{
                position: 'relative',
                padding: '12px 22px',
                borderRadius: 999,
                backgroundColor: PW_COLORS.ivoryDeep,
                border: `1px solid ${PW_COLORS.linenBorder}`,
                fontFamily: STUDIO_FONTS.sans,
                fontSize: 22,
                fontWeight: 600,
                color: PW_COLORS.taupe,
              }}
            >
              {txt}
              <div
                style={{
                  position: 'absolute',
                  left: 14,
                  top: '50%',
                  height: 3,
                  width: `${Math.max(0, Math.min(100, strike - idx * 14))}%`,
                  maxWidth: 'calc(100% - 28px)',
                  backgroundColor: '#B55B47',
                  borderRadius: 2,
                }}
              />
            </div>
          ))}
        </div>

        {/* Sleek luxury smartphone rising into center with REAL Invicraft cover */}
        <div
          style={{
            marginTop: 48,
            transform: `translate3d(0, ${(1 - phoneRise) * 260}px, 0) scale(${0.92 + 0.08 * phoneRise})`,
            opacity: phoneRise,
          }}
        >
          <CouturePhone
            src="prowedding/captures/invicraft_cover_clean.png"
            width={445}
            height={940}
            imgPanY={easedRange(frame, 20, 110, 0, -18, CURVES.quartOut)}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 3 (8.85s - 15.80s | 208f): BRAND REVEAL — PROWEDDING.ID
 * VO: "Kenalin, Prowedding.id! Platform undangan digital yang bikin momen spesial kamu jadi lebih berkesan."
 * ========================================================================== */
export const Scene3Brand: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useExitLift(208);

  const logoIn = springProgress(frame, fps, 4, 'editorial');
  const ratingIn = springProgress(frame, fps, 24, 'snappy');
  const phoneIn = springProgress(frame, fps, 16, 'editorial');

  // At frame 105 (12.35s), live tap transitions from prowedding.id homepage -> real opened wedding experience!
  const swapProgress = easedRange(frame, 108, 126, 0, 1, CURVES.quintInOut);

  return (
    <AbsoluteFill>
      <AtelierBackdrop showFlorals showKayon floralOpacity={0.78} kayonOpacity={0.06} />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          paddingTop: 148,
          transform: `translate3d(0, ${exit.y}px, 0) scale(${exit.scale})`,
          opacity: exit.opacity,
        }}
      >
        <MaskedText
          delay={0}
          style={{
            fontFamily: STUDIO_FONTS.sans,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.22em',
            color: PW_COLORS.goldDark,
            textTransform: 'uppercase',
          }}
        >
          KENALIN PLATFORM TERBAIK
        </MaskedText>

        {/* Official REAL ProWedding Logo */}
        <div
          style={{
            marginTop: 18,
            transform: `translate3d(0, ${(1 - logoIn) * 32}px, 0) scale(${0.88 + 0.12 * logoIn})`,
            opacity: logoIn,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Img
            src={staticFile('prowedding/brand/logo-prowedding.webp')}
            style={{ width: 390, height: 'auto', objectFit: 'contain' }}
          />
          <div
            style={{
              marginTop: 14,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '9px 24px',
              borderRadius: 999,
              backgroundColor: PW_COLORS.creamCard,
              border: `1.5px solid ${PW_COLORS.linenBorder}`,
              boxShadow: '0 8px 20px rgba(30,27,24,0.06)',
              opacity: ratingIn,
              transform: `translate3d(0, ${(1 - ratingIn) * 16}px, 0)`,
            }}
          >
            <span style={{ color: '#C8921F', fontSize: 22 }}>★★★★★</span>
            <span style={{ fontFamily: STUDIO_FONTS.sans, fontSize: 21, fontWeight: 700, color: PW_COLORS.espresso }}>
              4.9/5.0 · 1.200+ Pasangan Bahagia
            </span>
          </div>
        </div>

        {/* Hero Phone showing REAL prowedding.id homepage -> smoothly transitioning into REAL Invicraft live demo */}
        <div
          style={{
            position: 'relative',
            marginTop: 42,
            width: 470,
            height: 995,
            transform: `translate3d(0, ${(1 - phoneIn) * 140}px, 0) scale(${0.94 + 0.06 * phoneIn})`,
            opacity: phoneIn,
          }}
        >
          {/* Phone state A: Real prowedding.id homepage */}
          <div style={{ position: 'absolute', inset: 0, opacity: 1 - swapProgress }}>
            <CouturePhone
              src="prowedding/captures/home_mobile_hero.png"
              width={470}
              height={995}
              topSafePad={44}
              topBg="#FAF7F2"
              tapFrame={94}
              tapX="46%"
              tapY="62%"
              imgPanY={easedRange(frame, 18, 105, 0, -28, CURVES.quartOut)}
            />
          </div>

          {/* Phone state B: Real live Invicraft cover after tapping Lihat Demo */}
          {swapProgress > 0.01 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: swapProgress,
                transform: `translate3d(0, ${(1 - swapProgress) * 32}px, 0)`,
              }}
            >
              <CouturePhone
                src="prowedding/captures/invicraft_cover_clean.png"
                width={470}
                height={995}
                tapFrame={156}
                tapX="50%"
                tapY="68%"
                imgPanY={easedRange(frame, 110, 208, 0, -24, CURVES.quartOut)}
              />
            </div>
          )}

          {/* Floating authentic Atelier Badge on left */}
          <FeatureBadge
            icon={<Heart size={24} />}
            title="Estetika Atelier Couture"
            subtitle="Hangat, elegan & berkesan"
            delay={42}
            style={{ position: 'absolute', left: -120, bottom: 130, zIndex: 20 }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 4 (15.80s - 22.35s | 196f): DUAL LIVE THEME SHOWCASE (INVICRAFT + DANASWARA + CATALOG)
 * VO: "Di sini tersedia banyak pilihan desain yang elegan dan bisa disesuaikan dengan selera kamu dan pasangan."
 * ========================================================================== */
export const Scene4Themes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useExitLift(196);

  const leftPhone = springProgress(frame, fps, 6, 'editorial');
  const rightPhone = springProgress(frame, fps, 16, 'editorial');

  // Mid-scene (frame 112), showcase the REAL multi-theme catalog card smoothly rising at center!
  const catalogRise = springProgress(frame, fps, 112, 'editorial');
  const dualRecede = easedRange(frame, 108, 134, 0, 1, CURVES.quintInOut);

  return (
    <AbsoluteFill>
      <AtelierBackdrop showFlorals showKayon floralOpacity={0.72} kayonOpacity={0.09} />
      <TopAtelierMark label="KOLEKSI TEMA EKSKLUSIF" />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          paddingTop: 196,
          transform: `translate3d(0, ${exit.y}px, 0) scale(${exit.scale})`,
          opacity: exit.opacity,
        }}
      >
        <MaskedText
          delay={0}
          style={{
            fontFamily: STUDIO_FONTS.playfair,
            fontSize: 66,
            fontWeight: 600,
            color: PW_COLORS.espresso,
            textAlign: 'center',
            lineHeight: 1.12,
          }}
        >
          Banyak Pilihan Desain
        </MaskedText>
        <MaskedText
          delay={7}
          style={{
            fontFamily: STUDIO_FONTS.playfair,
            fontSize: 72,
            fontStyle: 'italic',
            fontWeight: 500,
            color: PW_COLORS.goldDark,
            textAlign: 'center',
            lineHeight: 1.08,
          }}
        >
          Modern · Jawa · Classic
        </MaskedText>

        {/* Dual Live Demo Phones side-by-side */}
        <div
          style={{
            position: 'relative',
            width: 980,
            height: 980,
            marginTop: 52,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          {/* Left Phone: REAL Invicraft (Modern Botanical Floral) */}
          <div
            style={{
              position: 'absolute',
              left: 36 - dualRecede * 48,
              top: 30,
              transform: `translate3d(${(1 - leftPhone) * -120}px, ${(1 - leftPhone) * 80}px, 0) rotate(${-5.5 - dualRecede * 3.5}deg) scale(${1 - dualRecede * 0.09})`,
              opacity: leftPhone * (1 - dualRecede * 0.45),
              zIndex: 4,
            }}
          >
            <CouturePhone
              src="prowedding/captures/invicraft_cover_clean.png"
              width={415}
              height={875}
              label="Invicraft · Floral Modern"
            />
          </div>

          {/* Right Phone: REAL Danaswara (Javanese Royal Heritage) */}
          <div
            style={{
              position: 'absolute',
              right: 36 - dualRecede * 48,
              top: 60,
              transform: `translate3d(${(1 - rightPhone) * 120}px, ${(1 - rightPhone) * 90}px, 0) rotate(${5.5 + dualRecede * 3.5}deg) scale(${1 - dualRecede * 0.09})`,
              opacity: rightPhone * (1 - dualRecede * 0.45),
              zIndex: 5,
            }}
          >
            <CouturePhone
              src="prowedding/captures/danaswara_cover_clean.png"
              width={415}
              height={875}
              label="Danaswara · Adat Jawa"
            />
          </div>

          {/* Center Rise: REAL prowedding.id/produk Multi-Theme Catalog! */}
          {frame >= 106 && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                zIndex: 14,
                transform: `translate3d(0, ${(1 - catalogRise) * 240}px, 0) scale(${0.92 + 0.08 * catalogRise})`,
                opacity: catalogRise,
              }}
            >
              <CouturePhone
                src="prowedding/captures/produk_themes_1.png"
                width={450}
                height={945}
                topSafePad={44}
                topBg="#FAF7F2"
                imgPanY={0}
                label="Katalog Tema Prowedding.id"
              />
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 5 (22.35s - 33.65s | 340f): REAL FEATURES TOUR PT. 1
 * Exact spoken triggers inside this 340-frame window (local frame 0 = 22.35s):
 *   0..118   (22.35s - 26.28s): "Mau masukin foto prewedding? Bisa!" -> invicraft_sec_gallery.png
 *   118..182 (26.28s - 28.42s): "Tambahin lagu favorit,"            -> danaswara_sec_hero.png + Music wave bar
 *   182..252 (28.42s - 30.75s): "cerita perjalanan cinta kalian,"     -> danaswara_sec_story.png
 *   252..340 (30.75s - 33.65s): "sampai lokasi... Google Maps. Semuanya ada!" -> danaswara_sec_event.png + Maps pin highlight
 * ========================================================================== */
export const Scene5Features1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useExitLift(340);

  const beats = [
    {
      start: 0,
      end: 118,
      eyebrow: 'FITUR 01 / GALERI',
      heading: 'Foto Prewedding',
      accent: 'Tampil Memukau',
      screen: 'prowedding/captures/invicraft_sec_gallery.png',
      badgeTitle: 'Galeri Prewedding HD',
      badgeSub: 'Tersusun rapi & elegan',
      icon: <Camera size={24} />,
      showMusicWave: false,
      showMapsRing: false,
    },
    {
      start: 118,
      end: 182,
      eyebrow: 'FITUR 02 / MUSIK LATAR',
      heading: 'Lagu Favorit',
      accent: 'Otomatis Terputar',
      screen: 'prowedding/captures/invicraft_sec_event.png',
      badgeTitle: 'Musik Romantis Autoplay',
      badgeSub: 'Bisa pilih lagu kenangan berdua',
      icon: <Music size={24} />,
      showMusicWave: true,
      showMapsRing: false,
    },
    {
      start: 182,
      end: 252,
      eyebrow: 'FITUR 03 / LOVE STORY',
      heading: 'Cerita Perjalanan',
      accent: 'Cinta Kalian',
      screen: 'prowedding/captures/danaswara_sec_story.png',
      badgeTitle: 'Timeline Kisah Cinta',
      badgeSub: 'Dari pertemuan hingga akad',
      icon: <Heart size={24} />,
      showMusicWave: false,
      showMapsRing: false,
    },
    {
      start: 252,
      end: 340,
      eyebrow: 'FITUR 04 / NAVIGASI',
      heading: 'Terhubung Langsung',
      accent: 'Google Maps',
      screen: 'prowedding/captures/danaswara_sec_event.png',
      badgeTitle: 'Navigasi Google Maps 1-Klik',
      badgeSub: 'Tamu tiba tepat waktu tanpa nyasar',
      icon: <MapPin size={24} />,
      showMusicWave: false,
      showMapsRing: true,
    },
  ];

  const activeIdx = beats.findIndex((b) => frame >= b.start && frame < b.end);
  const idx = activeIdx === -1 ? beats.length - 1 : activeIdx;
  const cur = beats[idx];
  const localF = frame - cur.start;
  const localDur = cur.end - cur.start;

  const slideIn = springProgress(localF, fps, 0, 'snappy');
  const panY = easedRange(localF, 0, localDur, 0, -24, CURVES.quartOut);

  return (
    <AbsoluteFill>
      <AtelierBackdrop showFlorals showKayon={idx >= 1} floralOpacity={0.62} kayonOpacity={0.07} />
      <TopAtelierMark label={cur.eyebrow} />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          paddingTop: 192,
          transform: `translate3d(0, ${exit.y}px, 0) scale(${exit.scale})`,
          opacity: exit.opacity,
        }}
      >
        {/* Dynamic headline synced to each spoken feature */}
        <div
          key={`hdr-${idx}`}
          style={{
            textAlign: 'center',
            transform: `translate3d(0, ${(1 - slideIn) * 30}px, 0)`,
            opacity: slideIn,
          }}
        >
          <div
            style={{
              fontFamily: STUDIO_FONTS.playfair,
              fontSize: 64,
              fontWeight: 600,
              color: PW_COLORS.espresso,
              lineHeight: 1.1,
            }}
          >
            {cur.heading}
          </div>
          <div
            style={{
              fontFamily: STUDIO_FONTS.playfair,
              fontSize: 70,
              fontStyle: 'italic',
              fontWeight: 500,
              color: PW_COLORS.goldDark,
              lineHeight: 1.14,
              paddingTop: 4,
            }}
          >
            {cur.accent}
          </div>
        </div>

        {/* 4-dot progress indicator */}
        <div style={{ display: 'flex', gap: 10, marginTop: 18, marginBottom: 28 }}>
          {beats.map((_, bIdx) => (
            <div
              key={bIdx}
              style={{
                width: bIdx === idx ? 44 : 12,
                height: 10,
                borderRadius: 99,
                backgroundColor: bIdx === idx ? PW_COLORS.goldDark : PW_COLORS.linenBorder,
              }}
            />
          ))}
        </div>

        {/* Center Hero Smartphone showing REAL live demo screen */}
        <div
          style={{
            position: 'relative',
            transform: `translate3d(${(1 - slideIn) * 54}px, 0, 0) scale(${0.96 + 0.04 * slideIn})`,
            opacity: 0.25 + 0.75 * slideIn,
          }}
        >
          <CouturePhone
            src={cur.screen}
            width={468}
            height={985}
            imgPanY={panY}
            tapFrame={cur.showMapsRing ? 280 - cur.start : undefined}
            tapX="50%"
            tapY="74%"
          />

          {/* Live animated music equalizer badge when talking about "lagu favorit" */}
          {cur.showMusicWave && (
            <div
              style={{
                position: 'absolute',
                right: -110,
                top: 220,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '16px 24px',
                borderRadius: 24,
                backgroundColor: 'rgba(30, 27, 24, 0.92)',
                border: `1.5px solid ${PW_COLORS.goldMid}`,
                boxShadow: '0 18px 36px rgba(0,0,0,0.24)',
                zIndex: 25,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 30 }}>
                {[0, 1, 2, 3].map((bar) => {
                  const h = 10 + 18 * Math.abs(Math.sin(frame * 0.28 + bar * 1.1));
                  return (
                    <div
                      key={bar}
                      style={{
                        width: 5,
                        height: h,
                        borderRadius: 3,
                        backgroundColor: PW_COLORS.goldLight,
                      }}
                    />
                  );
                })}
              </div>
              <div style={{ color: '#FFFDF9', fontFamily: STUDIO_FONTS.sans, fontSize: 20, fontWeight: 600 }}>
                Now Playing ♪
              </div>
            </div>
          )}

          {/* Crisp feature highlight pill */}
          <FeatureBadge
            icon={cur.icon}
            title={cur.badgeTitle}
            subtitle={cur.badgeSub}
            delay={0}
            style={{
              position: 'absolute',
              left: -120,
              bottom: 120,
              zIndex: 24,
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 6 (33.65s - 42.00s | 250f): REAL FEATURES TOUR PT. 2 (RSVP + UCAPAN + AMPLOP DIGITAL)
 * Exact spoken triggers (local frame 0 = 33.65s):
 *   0..124   (33.65s - 37.78s): "konfirmasi kehadiran secara online, kirim ucapan," -> danaswara_sec_rsvp.png
 *   124..250 (37.78s - 42.00s): "sampai memberikan hadiah lewat amplop digital."    -> danaswara_sec_gift.png -> tap -> danaswara_gift_modal.png!
 * ========================================================================== */
export const Scene6Features2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useExitLift(250);

  const isGiftPhase = frame >= 122;
  const phaseF = isGiftPhase ? frame - 122 : frame;
  const enter = springProgress(phaseF, fps, 0, 'editorial');

  // Inside Gift Phase: show real Wedding Gift screen -> tap "Kirim Kado" at local f=32 -> reveal REAL BCA/Prowedding Amplop Digital modal!
  const modalOpen = isGiftPhase ? easedRange(phaseF, 36, 52, 0, 1, CURVES.quintInOut) : 0;

  return (
    <AbsoluteFill>
      <AtelierBackdrop showFlorals showKayon floralOpacity={0.62} kayonOpacity={0.08} />
      <TopAtelierMark label={isGiftPhase ? 'AMPLOP DIGITAL · BANK & QRIS' : 'INTERAKTIF UNTUK TAMU'} />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          paddingTop: 194,
          transform: `translate3d(0, ${exit.y}px, 0) scale(${exit.scale})`,
          opacity: exit.opacity,
        }}
      >
        <div
          style={{
            textAlign: 'center',
            transform: `translate3d(0, ${(1 - enter) * 28}px, 0)`,
            opacity: enter,
          }}
        >
          <div
            style={{
              fontFamily: STUDIO_FONTS.playfair,
              fontSize: 64,
              fontWeight: 600,
              color: PW_COLORS.espresso,
              lineHeight: 1.1,
            }}
          >
            {isGiftPhase ? 'Kirim Hadiah via' : 'RSVP Online &'}
          </div>
          <div
            style={{
              fontFamily: STUDIO_FONTS.playfair,
              fontSize: 70,
              fontStyle: 'italic',
              fontWeight: 500,
              color: PW_COLORS.goldDark,
              lineHeight: 1.08,
            }}
          >
            {isGiftPhase ? 'Amplop Digital' : 'Ucapan & Doa Restu'}
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            marginTop: 42,
            width: 470,
            height: 985,
            transform: `translate3d(${(1 - enter) * 48}px, 0, 0)`,
            opacity: 0.3 + 0.7 * enter,
          }}
        >
          {!isGiftPhase ? (
            <>
              <CouturePhone
                src="prowedding/captures/danaswara_sec_rsvp.png"
                width={470}
                height={985}
                tapFrame={56}
                tapX="50%"
                tapY="80%"
                imgPanY={easedRange(frame, 0, 122, 0, -20, CURVES.quartOut)}
              />
              {/* Floating RSVP confirmation + wishes card */}
              <FeatureBadge
                icon={<UserCheck size={24} />}
                title="Konfirmasi Hadir Real-Time"
                subtitle="Rekap otomatis jumlah tamu"
                delay={14}
                style={{ position: 'absolute', left: -120, top: 58, zIndex: 24 }}
              />
              <FeatureBadge
                icon={<MessageCircleHeart size={24} />}
                title="Ucapan & Doa Tamu"
                subtitle="Tersimpan hangat selamanya"
                delay={62}
                dark
                style={{ position: 'absolute', right: -115, bottom: 165, zIndex: 25 }}
              />
            </>
          ) : (
            <>
              {/* Base real Wedding Gift card -> tap Kirim Kado */}
              <div style={{ position: 'absolute', inset: 0, opacity: 1 - modalOpen }}>
                <CouturePhone
                  src="prowedding/captures/danaswara_sec_gift.png"
                  width={470}
                  height={985}
                  tapFrame={26}
                  tapX="50%"
                  tapY="48%"
                />
              </div>
              {/* Real Opened Amplop Digital Modal (BCA / Prowedding / Salin Nomor!) */}
              {modalOpen > 0.01 && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: modalOpen,
                    transform: `translate3d(0, ${(1 - modalOpen) * 28}px, 0)`,
                  }}
                >
                  <CouturePhone
                    src="prowedding/captures/danaswara_gift_modal.png"
                    width={470}
                    height={985}
                    tapFrame={86}
                    tapX="50%"
                    tapY="57%"
                  />
                </div>
              )}
              <FeatureBadge
                icon={<Gift size={24} />}
                title="Salin Rekening 1-Klik"
                subtitle="Support Bank, QRIS & Kirim Kado"
                delay={46}
                dark
                style={{ position: 'absolute', left: -120, bottom: 130, zIndex: 26 }}
              />
            </>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 7 (42.00s - 49.75s | 232f): 3 LANGKAH MUDAH + SHARE WHATSAPP
 * VO: "Cara buatnya juga gampang banget. Tinggal pilih tema, lengkapi data, dan undangan siap dibagikan lewat WhatsApp."
 * Exact cues (local f=0 is 42.00s):
 *   f=80  (44.67s): Step 01 Pilih Tema
 *   f=112 (45.73s): Step 02 Lengkapi Data
 *   f=144 (46.80s): Step 03 Sebar via WhatsApp (+ real home_mobile_steps.png visual!)
 * ========================================================================== */
export const Scene7Steps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useExitLift(232);

  const steps = [
    {
      num: '01',
      title: 'Pilih Tema Favorit',
      desc: 'Modern floral, adat Jawa, atau klasik minimalis',
      icon: <Palette size={28} />,
      trigger: 68,
    },
    {
      num: '02',
      title: 'Lengkapi Data & Foto',
      desc: 'Isi nama mempelai, jadwal acara, galeri & lagu',
      icon: <FileEdit size={28} />,
      trigger: 106,
    },
    {
      num: '03',
      title: 'Siap Sebar via WhatsApp',
      desc: 'Nama tamu otomatis personal, kirim dalam hitungan detik',
      icon: <Send size={28} />,
      trigger: 142,
      isWa: true,
    },
  ];

  const previewIn = springProgress(frame, fps, 14, 'editorial');

  return (
    <AbsoluteFill>
      <AtelierBackdrop showFlorals floralOpacity={0.68} />
      <TopAtelierMark label="3 LANGKAH MUDAH · < 5 MENIT" />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          paddingTop: 194,
          paddingLeft: 76,
          paddingRight: 76,
          transform: `translate3d(0, ${exit.y}px, 0) scale(${exit.scale})`,
          opacity: exit.opacity,
        }}
      >
        <MaskedText
          delay={0}
          style={{
            fontFamily: STUDIO_FONTS.playfair,
            fontSize: 66,
            fontWeight: 600,
            color: PW_COLORS.espresso,
            textAlign: 'center',
            lineHeight: 1.12,
          }}
        >
          Cara Buatnya
        </MaskedText>
        <MaskedText
          delay={6}
          style={{
            fontFamily: STUDIO_FONTS.playfair,
            fontSize: 72,
            fontStyle: 'italic',
            fontWeight: 500,
            color: PW_COLORS.goldDark,
            textAlign: 'center',
            lineHeight: 1.08,
            marginBottom: 34,
          }}
        >
          Gampang Banget
        </MaskedText>

        {/* 3 Couture Step Cards lighting up progressively on exact spoken steps */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 22 }}>
          {steps.map((st, idx) => {
            const p = springProgress(frame, fps, Math.min(st.trigger, 14 + idx * 14), 'editorial');
            const active = frame >= st.trigger;
            const hl = active ? springProgress(frame, fps, st.trigger, 'snappy') : 0;
            return (
              <div
                key={st.num}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  padding: '26px 30px',
                  borderRadius: 28,
                  backgroundColor: active ? '#FFFDF9' : 'rgba(255,253,249,0.72)',
                  border: `2px solid ${active ? (st.isWa ? PW_COLORS.waDark : PW_COLORS.goldMid) : PW_COLORS.linenBorder}`,
                  boxShadow: active
                    ? '0 22px 46px rgba(110,86,24,0.16)'
                    : '0 8px 20px rgba(30,27,24,0.05)',
                  transform: `translate3d(0, ${(1 - p) * 44}px, 0) scale(${1 + hl * 0.025})`,
                  opacity: p,
                }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 22,
                    background: active
                      ? st.isWa
                        ? `linear-gradient(135deg, ${PW_COLORS.waDark}, ${PW_COLORS.waGreen})`
                        : `linear-gradient(135deg, ${PW_COLORS.goldDark}, ${PW_COLORS.goldMid})`
                      : PW_COLORS.ivoryDeep,
                    color: active ? '#FFFDF9' : PW_COLORS.goldDark,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {st.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: STUDIO_FONTS.mono,
                      fontSize: 17,
                      fontWeight: 500,
                      letterSpacing: '0.14em',
                      color: st.isWa && active ? PW_COLORS.waDark : PW_COLORS.goldDark,
                    }}
                  >
                    LANGKAH {st.num}
                  </div>
                  <div
                    style={{
                      fontFamily: STUDIO_FONTS.playfair,
                      fontSize: 34,
                      fontWeight: 600,
                      color: PW_COLORS.espresso,
                      lineHeight: 1.18,
                      marginTop: 2,
                    }}
                  >
                    {st.title}
                  </div>
                  <div
                    style={{
                      fontFamily: STUDIO_FONTS.sans,
                      fontSize: 22,
                      color: PW_COLORS.taupe,
                      marginTop: 4,
                      lineHeight: 1.35,
                    }}
                  >
                    {st.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Authentic Prowedding.id WhatsApp Share Preview Card (cropped cleanly onto real hand-holding-WA photo!) */}
        <div
          style={{
            marginTop: 34,
            width: '100%',
            height: 390,
            borderRadius: 30,
            overflow: 'hidden',
            border: `2px solid ${PW_COLORS.goldMid}`,
            boxShadow: '0 26px 56px rgba(30,27,24,0.16)',
            backgroundColor: '#1E1B18',
            position: 'relative',
            transform: `translate3d(0, ${(1 - previewIn) * 60}px, 0)`,
            opacity: previewIn,
          }}
        >
          <Img
            src={staticFile('prowedding/captures/home_mobile_steps.png')}
            style={{
              width: '100%',
              height: 'auto',
              transform: `translate3d(0, ${easedRange(frame, 0, 232, -935, -995, CURVES.quartOut)}px, 0)`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 18,
              left: 22,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 20px',
              borderRadius: 999,
              backgroundColor: 'rgba(18,140,126,0.95)',
              color: '#FFFFFF',
              fontFamily: STUDIO_FONTS.sans,
              fontSize: 20,
              fontWeight: 700,
              boxShadow: '0 10px 24px rgba(18,140,126,0.3)',
            }}
          >
            <Check size={20} />
            <span>Kirim Personal Tanpa Batas via WhatsApp</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 8 (49.75s - 57.45s | 232f): PRICING CLIMAX — ROYAL ESPRESSO & CHAMPAGNE FOIL
 * VO: "Dan yang paling menarik, harganya mulai dari Rp 35.000 saja, sekali bayar dan aktif selamanya!"
 * Exact cues (local f=0 is 49.75s):
 *   0..52   (49.75s - 51.48s): "Dan yang paling menarik..." (dramatic build + stillness before climax)
 *   52..148 (51.48s - 54.68s): "harganya mulai dari Rp 35.000 saja," -> GOLD FOIL PRICE STAMP!
 *   148..232(54.68s - 57.45s): "sekali bayar dan aktif selamanya!" -> Gold value pills lock in!
 * ========================================================================== */
export const Scene8Pricing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useExitLift(232);

  const cardReveal = springProgress(frame, fps, 48, 'heavy');
  const pricePop = springProgress(frame, fps, 60, 'editorial');
  const pill1 = springProgress(frame, fps, 146, 'snappy'); // "sekali bayar"
  const pill2 = springProgress(frame, fps, 168, 'snappy'); // "aktif selamanya!"
  const pill3 = springProgress(frame, fps, 184, 'snappy');

  // Subtle foil shimmer sweeping across the champagne border
  const shimmerX = easedRange(frame, 64, 140, -120, 140, CURVES.quintInOut);

  return (
    <AbsoluteFill>
      <AtelierBackdrop darkMode showFlorals showKayon floralOpacity={0.65} kayonOpacity={0.1} />
      <TopAtelierMark dark label="INVESTASI TERJANGKAU" />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingTop: 268,
          transform: `translate3d(0, ${exit.y}px, 0) scale(${exit.scale})`,
          opacity: exit.opacity,
        }}
      >
        <MaskedText
          delay={4}
          style={{
            fontFamily: STUDIO_FONTS.script,
            fontSize: 64,
            color: PW_COLORS.goldLight,
            textAlign: 'center',
          }}
        >
          Dan yang paling menarik...
        </MaskedText>

        {/* Gold Foil Embossed Wedding Invitation Pricing Card */}
        <div
          style={{
            position: 'relative',
            marginTop: 44,
            width: 870,
            padding: '64px 54px',
            borderRadius: 42,
            background: 'linear-gradient(155deg, rgba(48,40,30,0.94) 0%, rgba(26,22,18,0.98) 100%)',
            border: `2px solid ${PW_COLORS.goldMid}`,
            boxShadow: '0 40px 90px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,238,206,0.35)',
            transform: `translate3d(0, ${(1 - cardReveal) * 90}px, 0) scale(${0.88 + 0.12 * cardReveal})`,
            opacity: cardReveal,
            overflow: 'hidden',
            textAlign: 'center',
          }}
        >
          {/* Animated champagne foil sheen */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(115deg, transparent ${shimmerX - 24}%, rgba(255,238,206,0.14) ${shimmerX}%, transparent ${shimmerX + 24}%)`,
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              fontFamily: STUDIO_FONTS.sans,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.28em',
              color: PW_COLORS.goldLight,
              textTransform: 'uppercase',
            }}
          >
            HARGA MULAI DARI
          </div>

          {/* Hero Price in Gleaming Champagne Gold */}
          <div
            style={{
              marginTop: 20,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'baseline',
              gap: 14,
              transform: `scale(${0.86 + 0.14 * pricePop})`,
              opacity: pricePop,
            }}
          >
            <span
              style={{
                fontFamily: STUDIO_FONTS.playfair,
                fontSize: 54,
                fontStyle: 'italic',
                color: PW_COLORS.goldLight,
              }}
            >
              Rp
            </span>
            <span
              style={{
                fontFamily: STUDIO_FONTS.playfair,
                fontSize: 144,
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: '-0.03em',
                background: 'linear-gradient(180deg, #FFF6DF 0%, #E4C886 52%, #B58C35 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              35.000
            </span>
          </div>

          <div
            style={{
              width: 240,
              height: 1.5,
              background: `linear-gradient(90deg, transparent, ${PW_COLORS.goldMid}, transparent)`,
              margin: '36px auto',
            }}
          />

          {/* Value Stamps locking in on "sekali bayar dan aktif selamanya!" */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center' }}>
            {[
              { text: 'Sekali Bayar — Tanpa Biaya Bulanan', p: pill1 },
              { text: 'Aktif Selamanya & Bebas Revisi', p: pill2 },
              { text: 'Kirim Tamu Personal Tanpa Batas', p: pill3 },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '15px 30px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(255, 248, 232, 0.08)',
                  border: '1px solid rgba(232, 213, 163, 0.34)',
                  transform: `translate3d(0, ${(1 - item.p) * 24}px, 0) scale(${0.92 + 0.08 * item.p})`,
                  opacity: item.p,
                }}
              >
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 99,
                    backgroundColor: PW_COLORS.goldMid,
                    color: PW_COLORS.espresso,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Check size={20} strokeWidth={3} />
                </div>
                <span
                  style={{
                    fontFamily: STUDIO_FONTS.sans,
                    fontSize: 26,
                    fontWeight: 600,
                    color: '#FFFDF9',
                  }}
                >
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Subtle trust strip beneath foil card for balanced vertical composition */}
        <div
          style={{
            marginTop: 42,
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            opacity: pill1,
            transform: `translate3d(0, ${(1 - pill1) * 18}px, 0)`,
            fontFamily: STUDIO_FONTS.sans,
            fontSize: 22,
            fontWeight: 500,
            color: 'rgba(232, 213, 163, 0.82)',
            letterSpacing: '0.04em',
          }}
        >
          <span>★ 4.9/5.0 Rating</span>
          <span>·</span>
          <span>1.200+ Pasangan</span>
          <span>·</span>
          <span>Tanpa Biaya Tersembunyi</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 9 (57.45s - 66.80s | 280f): ROMANTIC EDITORIAL CLOSE & CTA
 * VO: "Yuk, bikin undangan pernikahan yang lebih praktis, elegan, dan berkesan. Langsung kunjungi Prowedding.id sekarang!"
 * ========================================================================== */
export const Scene9Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn = springProgress(frame, fps, 6, 'editorial');
  const phonesIn = springProgress(frame, fps, 16, 'editorial');
  const ctaIn = springProgress(frame, fps, 138, 'snappy'); // locks right on "Langsung kunjungi Prowedding.id sekarang!"
  const gentleDolly = easedRange(frame, 0, 280, 0.98, 1.03, CURVES.quartOut);

  // Subtle CTA glow breathing only AFTER landing (controlled gold pulse)
  const ctaScale = frame > 152 ? 1 + Math.sin((frame - 152) * 0.14) * 0.018 : 1;

  return (
    <AbsoluteFill>
      <AtelierBackdrop showFlorals showKayon floralOpacity={0.86} kayonOpacity={0.07} />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          paddingTop: 158,
          transform: `scale(${gentleDolly})`,
        }}
      >
        {/* Official ProWedding Wordmark */}
        <div
          style={{
            transform: `translate3d(0, ${(1 - logoIn) * 32}px, 0) scale(${0.9 + 0.1 * logoIn})`,
            opacity: logoIn,
          }}
        >
          <Img
            src={staticFile('prowedding/brand/logo-prowedding.webp')}
            style={{ width: 410, height: 'auto', objectFit: 'contain' }}
          />
        </div>

        {/* Poetic Wedding Trio synced to "lebih praktis, elegan, dan berkesan" */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            marginTop: 22,
            fontFamily: STUDIO_FONTS.playfair,
            fontSize: 42,
            fontStyle: 'italic',
            color: PW_COLORS.goldDark,
          }}
        >
          {['Praktis', 'Elegan', 'Berkesan'].map((w, i) => {
            const wp = springProgress(frame, fps, 36 + i * 24, 'snappy');
            return (
              <React.Fragment key={w}>
                <span style={{ opacity: wp, transform: `translate3d(0, ${(1 - wp) * 18}px, 0)`, display: 'inline-block' }}>
                  {w}
                </span>
                {i < 2 && <span style={{ opacity: wp * 0.5, fontStyle: 'normal' }}>·</span>}
              </React.Fragment>
            );
          })}
        </div>

        {/* Twin Angled Real Live Demo Showcase (Invicraft + Danaswara) */}
        <div
          style={{
            position: 'relative',
            width: 880,
            height: 750,
            marginTop: 34,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 65,
              top: 24,
              transform: `translate3d(${(1 - phonesIn) * -80}px, ${(1 - phonesIn) * 70}px, 0) rotate(-7deg)`,
              opacity: phonesIn,
            }}
          >
            <CouturePhone src="prowedding/captures/invicraft_cover_clean.png" width={360} height={745} />
          </div>
          <div
            style={{
              position: 'absolute',
              right: 65,
              top: 44,
              transform: `translate3d(${(1 - phonesIn) * 80}px, ${(1 - phonesIn) * 70}px, 0) rotate(7deg)`,
              opacity: phonesIn,
            }}
          >
            <CouturePhone src="prowedding/captures/danaswara_cover_clean.png" width={360} height={745} />
          </div>
        </div>

        {/* Prominent Antique-Gold CTA Seal ("Langsung kunjungi Prowedding.id sekarang!") */}
        <div
          style={{
            marginTop: 48,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            transform: `translate3d(0, ${(1 - ctaIn) * 34}px, 0) scale(${(0.9 + 0.1 * ctaIn) * ctaScale})`,
            opacity: ctaIn,
          }}
        >
          <div
            style={{
              padding: '24px 68px',
              borderRadius: 999,
              background: `linear-gradient(135deg, ${PW_COLORS.goldDark} 0%, #8E6E23 55%, ${PW_COLORS.goldDark} 100%)`,
              color: '#FFFDF9',
              boxShadow: '0 24px 52px rgba(110,86,24,0.38), inset 0 1px 1px rgba(255,255,255,0.4)',
              fontFamily: STUDIO_FONTS.playfair,
              fontSize: 48,
              fontWeight: 600,
              letterSpacing: '0.02em',
            }}
          >
            prowedding.id
          </div>
          <div
            style={{
              fontFamily: STUDIO_FONTS.sans,
              fontSize: 23,
              fontWeight: 600,
              color: PW_COLORS.taupe,
              letterSpacing: '0.06em',
            }}
          >
            Mulai Rp 35.000 · Aktif Selamanya · Cek Live Demo
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
