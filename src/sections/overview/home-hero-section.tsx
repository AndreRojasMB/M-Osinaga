import type { BoxProps } from '@mui/material/Box';

import { useEffect, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------
// Secuencia GLOBAL 1 -> 9
const carouselImages = [
  '/assets/images/machine/banner/1.png',
  '/assets/images/machine/banner/2.png',
  '/assets/images/machine/banner/3.png',
  '/assets/images/machine/banner/4.png',
  '/assets/images/machine/banner/5.png',
  '/assets/images/machine/banner/6.png',
  '/assets/images/machine/banner/7.png',
  '/assets/images/machine/banner/8.png',
  '/assets/images/machine/banner/9.png',
];

const BG = '#19304e';

// ✅ Fondo de las “tarjetas” donde van las imágenes
const CARD_BG = '#19304e';

// PNG base (por si quieres usarlo para ajustar overlays)
const PNG_BG = '#19304e';

const STEP_MS = 2400; // velocidad
const FADE_MS = 520;

const IMG_PAD_MAIN = 22;
const IMG_PAD_THUMB = 14;

// ----------------------------------------------------------------------

function preload(src: string) {
  const img = new Image();
  img.src = src;
}

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export function HomeHeroSection({ sx, ...other }: BoxProps) {
  const len = carouselImages.length;

  // activeIndex = índice del MAIN (0..8)
  const [activeIndex, setActiveIndex] = useState(0);

  // Crossfade MAIN
  const [mainPrev, setMainPrev] = useState<string | null>(null);
  const [mainFading, setMainFading] = useState(false);

  // Crossfade THUMBS (3 thumbs)
  const [thumbPrev, setThumbPrev] = useState<(string | null)[]>([null, null, null]);
  const [thumbFading, setThumbFading] = useState<boolean[]>([false, false, false]);

  // Precarga total (evita parpadeo)
  useEffect(() => {
    carouselImages.forEach(preload);
  }, []);

  // Derivados: main + thumbs “en orden”
  const main = useMemo(() => carouselImages[activeIndex], [activeIndex]);

  const thumbs = useMemo(() => {
    // Las 3 siguientes en el carrusel: (active+1), (active+2), (active+3)
    return [
      carouselImages[mod(activeIndex + 1, len)],
      carouselImages[mod(activeIndex + 2, len)],
      carouselImages[mod(activeIndex + 3, len)],
    ];
  }, [activeIndex, len]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const nextIndex = mod(activeIndex + 1, len);

      // Precarga el siguiente main y los siguientes thumbs
      preload(carouselImages[nextIndex]);
      preload(carouselImages[mod(nextIndex + 1, len)]);
      preload(carouselImages[mod(nextIndex + 2, len)]);
      preload(carouselImages[mod(nextIndex + 3, len)]);

      // Guardamos prev y activamos fade (main y thumbs)
      setMainPrev(main);
      setMainFading(true);

      setThumbPrev(thumbs);
      setThumbFading([true, true, true]);

      // A mitad del fade, cambiamos el índice (thumb->main)
      window.setTimeout(() => {
        setActiveIndex(nextIndex);

        // Fin del fade
        window.setTimeout(() => {
          setMainFading(false);
          setMainPrev(null);

          setThumbFading([false, false, false]);
          setThumbPrev([null, null, null]);
        }, FADE_MS);
      }, FADE_MS);
    }, STEP_MS);

    return () => window.clearInterval(interval);
  }, [activeIndex, len, main, thumbs]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        bgcolor: BG,
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 10, md: 0 },
        ...sx,
      }}
      {...other}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:'#19304e',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative' }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '480px 1fr' },
            gap: { xs: 6, md: 8 },
            alignItems: 'center',
          }}
        >
          {/* Galería editorial */}
          <Box
            sx={{
              order: { xs: 1, lg: 2 },
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.7fr 0.9fr' },
              gap: 2.5,
              height: { xs: 360, md: 520, lg: 620 },
              ml: { lg: 'auto' },
              mr: { lg: -4 },
              width: { lg: 'calc(100% + 32px)' },
            }}
          >
            {/* MAIN (grande) */}
            <MediaCard
              kind="main"
              src={main}
              prevSrc={mainPrev}
              fading={mainFading}
              pad={IMG_PAD_MAIN}
            />

            {/* THUMBS (3 pequeñas, en orden) */}
            <Box sx={{ display: 'grid', gridTemplateRows: 'repeat(3, 1fr)', gap: 2.5 }}>
              {thumbs.map((src, i) => (
                <MediaCard
                  key={`thumb-${activeIndex}-${i}`}
                  kind="thumb"
                  src={src}
                  prevSrc={thumbPrev[i]}
                  fading={thumbFading[i]}
                  pad={IMG_PAD_THUMB}
                />
              ))}
            </Box>
          </Box>

          {/* Branding */}
          <Box sx={{ order: { xs: 2, lg: 1 }, textAlign: { xs: 'center', lg: 'left' } }}>
            <Box
              sx={{
                maxWidth: { xs: 280, sm: 340, md: 420, lg: 480 },
                mx: { xs: 'auto', lg: 0 },
              }}
            >
              <Box
                component="img"
                src="/assets/icons/workspaces/logo-osinaga.png"
                alt="Maquinarias Osinaga"
                sx={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: 3,
                  filter: 'drop-shadow(0 18px 45px rgba(7, 104, 232, 0.35))',
                }}
              />
            </Box>

            <Box sx={{ mt: { xs: 5, md: 7 } }}>
              <Typography
                variant="h5"
                sx={{
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: { xs: 20, md: 24 },
                  lineHeight: 1.35,
                  mb: 1.6,
                }}
              >
                +25 años fabricando maquinaria
              </Typography>

              <Box
                sx={{
                  width: '100%',
                  height: '3px',
                  borderRadius: '999px',
                  background: 'white',
                  boxShadow: '0 2px 10px rgba(7,104,232,0.28)',
                  mb: 4,
                }}
              />

              <Typography
                variant="h5"
                sx={{
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: { xs: 20, md: 24 },
                  lineHeight: 1.35,
                  mb: 1.6,
                }}
              >
                Tecnología peruana fabricada localmente
              </Typography>

              <Box
                sx={{
                  width: '100%',
                  height: '3px',
                  borderRadius: '999px',
                  background: 'white',
                  boxShadow: '0 2px 10px rgba(7,104,232,0.28)',
                }}
              />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

// ----------------------------------------------------------------------

type MediaCardProps = {
  kind: 'main' | 'thumb';
  src: string;
  prevSrc: string | null;
  fading: boolean;
  pad: number;
};

function MediaCard({ kind, src, prevSrc, fading, pad }: MediaCardProps) {
  const isMain = kind === 'main';

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 4,
        border: '1px solid rgba(255,255,255,0.14)',
        boxShadow: isMain ? '0 18px 60px rgba(0,0,0,0.25)' : '0 14px 40px rgba(0,0,0,0.22)',
        background: CARD_BG, // ✅ tu color pedido
        transition: 'transform 220ms ease, box-shadow 220ms ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: '0 22px 60px rgba(7,104,232,0.26)',
        },
      }}
    >
      {/* Layer para “igualar” visualmente PNGs con fondo #2E4688 */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          background:
            `radial-gradient(700px 420px at 50% 38%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 60%),` +
            `linear-gradient(180deg, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.18) 100%)`,
          mixBlendMode: 'normal',
        }}
      />

      {/* Overlay suave */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          pointerEvents: 'none',
          background:
            'linear-gradient(135deg, rgba(7,104,232,0.12) 0%, rgba(0,0,0,0) 60%),' +
            (isMain ? 'linear-gradient(0deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 55%)' : ''),
        }}
      />

      {/* Imagen actual */}
      <Box
        component="img"
        src={src}
        alt={isMain ? 'Maquinaria destacada' : 'Maquinaria'}
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'contain', // ✅ completa y centrada
          objectPosition: 'center',
          padding: `${pad}px`,
          transition: `opacity ${FADE_MS}ms ease, filter ${FADE_MS}ms ease, transform ${FADE_MS}ms ease`,
          opacity: fading ? 0 : 1,
          filter: fading ? 'brightness(0.98) blur(1px)' : 'brightness(1)',
          transform: fading ? 'scale(1.01)' : 'scale(1.03)', // ✅ micro-zoom “imperceptible”
          zIndex: 2,
        }}
      />

      {/* Imagen previa (crossfade inverso) */}
      {prevSrc && (
        <Box
          component="img"
          src={prevSrc}
          alt=""
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
            padding: `${pad}px`,
            transition: `opacity ${FADE_MS}ms ease, filter ${FADE_MS}ms ease`,
            opacity: fading ? 1 : 0,
            filter: fading ? 'brightness(1)' : 'brightness(0.98) blur(1px)',
            zIndex: 1,
          }}
        />
      )}
    </Box>
  );
}
