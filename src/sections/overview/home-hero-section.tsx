import type { BoxProps } from '@mui/material/Box';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FRAME_ROOT = '/assets/video-scroll/frames';
const WHATSAPP_URL = `https://wa.me/51997425196?text=${encodeURIComponent('Hola, me gustaría solicitar una cotización')}`;

const heroMetrics = [
  { value: '+25', label: 'años fabricando maquinaria' },
  { value: 'AISI 304', label: 'acero inoxidable sanitario' },
  { value: '360°', label: 'asesoría, instalación y soporte' },
];

const processSteps = ['Diseño técnico', 'Fabricación TIG', 'Automatización', 'Entrega operativa'];

function getSequenceFrames(name: string, count: number) {
  return Array.from(
    { length: count },
    (_, index) => `${FRAME_ROOT}/${name}/frame-${String(index + 1).padStart(4, '0')}.webp`
  );
}

function setImageSource(element: HTMLImageElement | null, src: string) {
  if (element && element.getAttribute('src') !== src) {
    element.setAttribute('src', src);
  }
}

export function HomeHeroSection({ sx, ...other }: BoxProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const detailFrameRef = useRef<HTMLImageElement | null>(null);
  const primaryImagesRef = useRef<HTMLImageElement[]>([]);
  const lastFrameRef = useRef(-1);

  const [isReady, setIsReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  const primaryFrames = useMemo(() => getSequenceFrames('rom5', 64), []);
  const detailFrames = useMemo(() => getSequenceFrames('rom2', 96), []);

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    const image = primaryImagesRef.current[frameIndex];

    if (!canvas || !stage || !image?.complete || !image.naturalWidth) {
      return;
    }

    const width = Math.max(stage.clientWidth, 1);
    const height = Math.max(stage.clientHeight, 1);
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const targetWidth = Math.round(width * pixelRatio);
    const targetHeight = Math.round(height * pixelRatio);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    const context = canvas.getContext('2d');
    if (!context) return;

    context.clearRect(0, 0, targetWidth, targetHeight);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';

    const scale = Math.max(targetWidth / image.naturalWidth, targetHeight / image.naturalHeight);
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    const x = (targetWidth - drawWidth) / 2;
    const y = (targetHeight - drawHeight) / 2;

    context.drawImage(image, x, y, drawWidth, drawHeight);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const total = primaryFrames.length + detailFrames.length;

    function onImageSettled() {
      loaded += 1;
      if (!cancelled) {
        setLoadProgress(Math.round((loaded / total) * 100));
      }
    }

    function loadImage(src: string) {
      return new Promise<HTMLImageElement>((resolve) => {
        const image = new Image();
        image.decoding = 'async';
        image.onload = () => {
          onImageSettled();
          resolve(image);
        };
        image.onerror = () => {
          onImageSettled();
          resolve(image);
        };
        image.src = src;
      });
    }

    Promise.all([Promise.all(primaryFrames.map(loadImage)), Promise.all(detailFrames.map(loadImage))]).then(
      ([primaryImages]) => {
        if (cancelled) return;
        primaryImagesRef.current = primaryImages;
        lastFrameRef.current = 0;
        setImageSource(detailFrameRef.current, detailFrames[0]);
        drawFrame(0);
        setIsReady(true);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [detailFrames, drawFrame, primaryFrames]);

  useEffect(() => {
    if (!isReady || !canvasRef.current?.parentElement) return undefined;

    const stage = canvasRef.current.parentElement;
    const observer = new ResizeObserver(() => {
      drawFrame(Math.max(lastFrameRef.current, 0));
      ScrollTrigger.refresh();
    });

    observer.observe(stage);
    drawFrame(Math.max(lastFrameRef.current, 0));

    return () => observer.disconnect();
  }, [drawFrame, isReady]);

  useGSAP(
    () => {
      if (!isReady || !sectionRef.current || !pinRef.current) return undefined;

      const playhead = { primary: 0, detail: 0 };

      const renderSequence = () => {
        const primaryIndex = Math.round(playhead.primary);
        const detailIndex = Math.round(playhead.detail);

        if (primaryIndex !== lastFrameRef.current) {
          lastFrameRef.current = primaryIndex;
          drawFrame(primaryIndex);
        }

        setImageSource(detailFrameRef.current, detailFrames[detailIndex] ?? detailFrames[0]);
      };

      const media = gsap.matchMedia();

      media.add('(min-width: 900px)', () => {
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=2600',
            scrub: 0.9,
            pin: pinRef.current,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .to(
            playhead,
            {
              primary: primaryFrames.length - 1,
              detail: detailFrames.length - 1,
              duration: 1,
              onUpdate: renderSequence,
            },
            0
          )
          .fromTo('.hero-sequence-stage', { scale: 0.98, y: 18 }, { scale: 1.04, y: -8, duration: 1 }, 0)
          .to('.hero-step', { opacity: 1, y: 0, stagger: 0.05, duration: 0.22 }, 0.18)
          .to(
            '.hero-brand-panel',
            {
              x: () => Math.min(window.innerWidth * 0.28, 390),
              y: () => Math.min(window.innerHeight * 0.36, 260),
              scale: 0.78,
              opacity: 0.68,
              zIndex: 2,
              duration: 0.28,
              ease: 'power2.inOut',
            },
            0.72
          )
          .to('.hero-brand-title', { letterSpacing: '0.05em', opacity: 0.9, duration: 0.28 }, 0.72)
          .to(
            '.hero-data-panel',
            {
              x: () => -Math.min(window.innerWidth * 0.47, 660),
              y: () => -Math.min(window.innerHeight * 0.16, 130),
              scale: 1.04,
              opacity: 1,
              zIndex: 9,
              duration: 0.28,
              ease: 'power2.inOut',
            },
            0.72
          );

        return () => timeline.kill();
      });

      media.add('(max-width: 899px)', () => {
        gsap.from('.hero-brand-panel, .hero-sequence-stage, .hero-data-panel', {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
        });

        const trigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 78%',
          end: 'bottom top',
          scrub: 0.35,
          onUpdate: (self) => {
            playhead.primary = self.progress * (primaryFrames.length - 1);
            playhead.detail = self.progress * (detailFrames.length - 1);
            renderSequence();
          },
        });

        return () => trigger.kill();
      });

      return () => media.revert();
    },
    { scope: sectionRef, dependencies: [detailFrames, drawFrame, isReady, primaryFrames] }
  );

  return (
    <Box
      ref={sectionRef}
      component="section"
      id="inicio"
      sx={{
        position: 'relative',
        overflow: 'clip',
        ...sx,
      }}
      {...other}
    >
      <Box
        ref={pinRef}
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          pt: { xs: 13, md: 12 },
          pb: { xs: 8, md: 7 },
        }}
      >
        <Container maxWidth="xl" sx={{ position: 'relative' }}>
          <Box
            sx={{
              minHeight: { xs: 'auto', md: 'calc(100vh - 150px)' },
              display: 'grid',
              alignItems: 'center',
              position: 'relative',
              gap: { xs: 4, md: 0 },
            }}
          >
            <Box
              className="hero-brand-panel"
              sx={{
                zIndex: 4,
                width: { xs: '100%', md: 455, lg: 500 },
                maxWidth: { md: 400, lg: 430 },
                position: { xs: 'relative', md: 'absolute' },
                left: { md: 0 },
                top: { md: '12%' },
                textAlign: { xs: 'center', md: 'left' },
                transformOrigin: 'left top',
              }}
            >
              <Box
                sx={{
                  width: { xs: 210, sm: 270, md: 320 },
                  mx: { xs: 'auto', md: 0 },
                  mb: { xs: 2.5, md: 3 },
                  filter: 'drop-shadow(0 18px 42px rgba(7, 104, 232, 0.28))',
                }}
              >
                <Box
                  component="img"
                  src="/assets/icons/workspaces/logo-osinaga.png"
                  alt="Maquinarias Osinaga"
                  sx={{ display: 'block', width: '100%', height: 'auto' }}
                />
              </Box>

              <Typography
                sx={{
                  color: '#BBCCE2',
                  fontSize: { xs: '0.74rem', md: '0.78rem' },
                  fontWeight: 800,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  mb: 1.2,
                  maxWidth: { xs: 300, md: 'none' },
                  mx: { xs: 'auto', md: 0 },
                  lineHeight: 1.55,
                }}
              >
                Ingeniería peruana para vapor, agua y sauna
              </Typography>

              <Typography
                className="hero-brand-title"
                variant="h1"
                sx={{
                  color: '#fff',
                  fontWeight: 900,
                  fontSize: { xs: '2.2rem', sm: '3rem', md: '3.35rem', lg: '3.78rem' },
                  lineHeight: 0.95,
                  letterSpacing: 0,
                  textTransform: 'uppercase',
                  maxWidth: { xs: 620, md: 390 },
                  mx: { xs: 'auto', md: 0 },
                }}
              >
                <Box component="span" sx={{ display: 'block' }}>
                  Maquinaria
                </Box>
                <Box component="span" sx={{ display: 'block' }}>
                  industrial
                </Box>
                <Box component="span" sx={{ display: 'block' }}>
                  elegante
                </Box>
              </Typography>

              <Typography
                sx={{
                  mt: { xs: 2, md: 2.5 },
                  color: 'rgba(255,255,255,0.78)',
                  fontSize: { xs: '1rem', md: '1.08rem' },
                  lineHeight: 1.75,
                  maxWidth: { xs: 290, sm: 440 },
                  mx: { xs: 'auto', md: 0 },
                }}
              >
                Equipos en acero inoxidable fabricados para operar con precisión, seguridad y una
                presencia visual a la altura de proyectos premium.
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  flexWrap: 'wrap',
                  gap: 1,
                  alignItems: 'center',
                  justifyContent: { xs: 'center', md: 'flex-start' },
                  maxWidth: { xs: 280, sm: 330, md: 'none' },
                  mx: { xs: 'auto', md: 0 },
                  mt: 2.5,
                }}
              >
                {['Sauna', 'Spa', 'Hotelería', 'Industria'].map((label) => (
                  <Box
                    key={label}
                    className="hero-step"
                    sx={{
                      opacity: { xs: 1, md: 0.35 },
                      transform: { md: 'translateY(12px)' },
                      px: { xs: 1.25, md: 1.6 },
                      py: 0.85,
                      borderRadius: '999px',
                      border: '1px solid rgba(187,204,226,0.22)',
                      color: '#faf7f2',
                      bgcolor: 'rgba(255,255,255,0.045)',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {label}
                  </Box>
                ))}
              </Box>

              <Button
                component="a"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                sx={{
                  mt: { xs: 3, md: 3.6 },
                  px: { xs: 2.6, md: 3.2 },
                  py: 1.45,
                  borderRadius: '999px',
                  bgcolor: '#faf7f2',
                  color: '#19304e',
                  fontWeight: 900,
                  fontSize: { xs: '0.95rem', md: '1rem' },
                  textTransform: 'none',
                  boxShadow: '0 18px 40px rgba(0,0,0,0.18)',
                  gap: 1.25,
                  '&:hover': {
                    bgcolor: '#ffffff',
                    boxShadow: '0 20px 48px rgba(37, 211, 102, 0.30)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                <Box
                  component="span"
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    bgcolor: '#25D366',
                    boxShadow: '0 0 0 8px rgba(37,211,102,0.14)',
                  }}
                />
                Cotiza tu proyecto
              </Button>
            </Box>

            <Box
              className="hero-sequence-stage"
              sx={{
                position: 'relative',
                justifySelf: 'center',
                width: { xs: 'min(76vw, 310px)', sm: 420, md: 'min(36vw, 480px)', lg: 500 },
                height: { xs: 520, sm: 650, md: 'min(78vh, 790px)' },
                minHeight: { md: 650 },
                overflow: 'hidden',
                isolation: 'isolate',
                bgcolor: 'transparent',
                border: 0,
                borderRadius: 0,
                boxShadow: '0 42px 110px rgba(0,0,0,0.34)',
              }}
            >
              <canvas
                ref={canvasRef}
                aria-label="Secuencia de maquinaria industrial Osinaga"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  zIndex: 0,
                }}
              />

              {!isReady && (
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 5,
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: 'rgba(8,20,35,0.72)',
                    color: '#BBCCE2',
                    fontWeight: 900,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  {loadProgress}% cargado
                </Box>
              )}
            </Box>

            <Box
              className="hero-data-panel"
              sx={{
                zIndex: 5,
                position: { xs: 'relative', md: 'absolute' },
                right: { md: 0 },
                bottom: { md: '9%' },
                width: { xs: 'min(82vw, 320px)', sm: '100%', md: 360 },
                mx: { xs: 'auto', md: 0 },
                opacity: { xs: 1, md: 0.78 },
                mt: { xs: 1, md: 0 },
                transformOrigin: 'center center',
              }}
            >
              <Box
                sx={{
                  display: 'grid',
                  gap: 1.4,
                  p: { xs: 1.6, md: 2.4 },
                  borderRadius: 4,
                  border: '1px solid rgba(187,204,226,0.16)',
                  bgcolor: 'rgba(8,20,35,0.34)',
                  boxShadow: '0 20px 52px rgba(0,0,0,0.16)',
                }}
              >
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '54px 1fr', md: '80px 1fr' },
                    gap: { xs: 1.1, md: 1.5 },
                    alignItems: 'center',
                  }}
                >
                  <Box
                    component="img"
                    ref={detailFrameRef}
                    src={detailFrames[0]}
                    alt="Detalle de fabricación Osinaga"
                    sx={{
                      width: { xs: 54, md: 80 },
                      height: { xs: 78, md: 112 },
                      objectFit: 'cover',
                      borderRadius: 2.2,
                      border: '1px solid rgba(255,255,255,0.12)',
                      bgcolor: 'rgba(187,204,226,0.08)',
                    }}
                  />
                  <Box>
                    <Typography
                      sx={{
                        color: '#BBCCE2',
                        fontSize: { xs: '0.64rem', md: '0.7rem' },
                        fontWeight: 900,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Proceso visible
                    </Typography>
                    <Typography
                      sx={{
                        color: '#fff',
                        fontWeight: 800,
                        lineHeight: 1.35,
                        mt: 0.7,
                        fontSize: { xs: '0.82rem', md: '1rem' },
                      }}
                    >
                      Cada pieza comunica precisión, resistencia y confianza técnica.
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 1 }}>
                  {heroMetrics.map((metric) => (
                    <Box
                      key={metric.label}
                      sx={{
                        borderTop: '1px solid rgba(187,204,226,0.18)',
                        pt: 1.2,
                      }}
                    >
                      <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: { xs: '1rem', md: '1.12rem' } }}>
                        {metric.value}
                      </Typography>
                      <Typography sx={{ color: 'rgba(255,255,255,0.62)', fontSize: '0.72rem', lineHeight: 1.25 }}>
                        {metric.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ display: 'grid', gap: 0.8 }}>
                  {processSteps.map((step, index) => (
                    <Box
                      key={step}
                      className="hero-step"
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: '24px 1fr',
                        alignItems: 'center',
                        gap: 1,
                        opacity: { xs: 1, md: 0.5 },
                        transform: { md: 'translateY(8px)' },
                      }}
                    >
                      <Box
                        sx={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          display: 'grid',
                          placeItems: 'center',
                          bgcolor: 'rgba(187,204,226,0.16)',
                          color: '#BBCCE2',
                          fontSize: '0.72rem',
                          fontWeight: 900,
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontWeight: 700, fontSize: '0.88rem' }}>
                        {step}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
