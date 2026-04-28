import type { BoxProps } from '@mui/material/Box';

import { useEffect, useRef, useState } from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { RevealOnScroll } from 'src/components/reveal-on-scroll';

const capabilities = [
  {
    iconSrc: '/assets/images/icon/ic1.png',
    title: 'Acero inoxidable AISI 304',
    text: 'Cuerpos, tanques y componentes pensados para higiene, durabilidad y operación continua.',
  },
  {
    iconSrc: '/assets/images/icon/ic2.png',
    title: 'Sauna, spa e industria',
    text: 'Equipos adaptados a hoteles, gimnasios, centros de bienestar, hogares y procesos industriales.',
  },
  {
    iconSrc: '/assets/images/icon/ic 3.png',
    title: 'Asesoría técnica real',
    text: 'Dimensionamiento, consumo, instalación y mantenimiento con criterio de ingeniería aplicada.',
  },
  {
    iconSrc: '/assets/images/icon/ic 4.png',
    title: 'Automatización segura',
    text: 'Control de nivel, presión, temperatura y operación para proteger al usuario y al equipo.',
  },
  {
    iconSrc: '/assets/images/icon/ic 5.png',
    title: 'Eficiencia energética',
    text: 'Diseño orientado a reducir pérdidas, mejorar tiempos de respuesta y sostener rendimiento.',
  },
];

const workflow = ['Diagnóstico', 'Ingeniería', 'Fabricación', 'Instalación', 'Soporte'];

export function HomeAboutSection({ sx, ...other }: BoxProps) {
  const [counter, setCounter] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const counterStartedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !counterStartedRef.current) {
          counterStartedRef.current = true;
          animateCounter();
          observer.disconnect();
        }
      },
      { threshold: 0.24 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const animateCounter = () => {
    const target = 25;
    const duration = 1700;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCounter(Math.round(target * eased));

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  };

  return (
    <Box
      ref={sectionRef}
      component="section"
      id="nosotros"
      sx={{
        py: { xs: 8, md: 12 },
        position: 'relative',
        overflow: 'hidden',
        ...sx,
      }}
      {...other}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '0.9fr 1.1fr' },
            gap: { xs: 5, md: 7 },
            alignItems: 'end',
            mb: { xs: 5, md: 7 },
          }}
        >
          <RevealOnScroll distance={28}>
            <Box>
              <Typography
                sx={{
                  color: '#BBCCE2',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  mb: 1.5,
                }}
              >
                Nosotros
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  color: '#fff',
                  fontSize: { xs: '2.15rem', sm: '2.8rem', md: '4rem' },
                  fontWeight: 900,
                  lineHeight: 0.98,
                  letterSpacing: 0,
                  maxWidth: 760,
                }}
              >
                Fabricamos confianza en acero inoxidable.
              </Typography>
            </Box>
          </RevealOnScroll>

          <RevealOnScroll delay={120} distance={28}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '180px 1fr' },
                gap: { xs: 2.5, md: 4 },
                alignItems: 'center',
                py: { xs: 0, md: 1 },
              }}
            >
              <Box sx={{ textAlign: { xs: 'left', md: 'center' } }}>
                <Typography
                  sx={{
                    color: '#BBCCE2',
                    fontSize: { xs: '3rem', md: '4.4rem' },
                    fontWeight: 900,
                    lineHeight: 0.9,
                    textShadow: '0 18px 44px rgba(187,204,226,0.12)',
                  }}
                >
                  +{counter}
                </Typography>
                <Typography
                  sx={{
                    color: 'rgba(255,255,255,0.72)',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    fontSize: '0.76rem',
                    mt: 1,
                  }}
                >
                  años de experiencia
                </Typography>
              </Box>

              <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.04rem', lineHeight: 1.75 }}>
                Maquinarias Osinaga une fabricación local, experiencia en campo y acabados industriales para
                convertir cada proyecto en un sistema confiable: bien dimensionado, bien instalado y listo para
                trabajar.
              </Typography>
            </Box>
          </RevealOnScroll>
        </Box>

        <RevealOnScroll delay={180}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: `repeat(${workflow.length}, 1fr)` },
              gap: 1,
              mb: { xs: 5, md: 6 },
              p: 1,
              borderRadius: 3,
              border: '1px solid rgba(187,204,226,0.10)',
              bgcolor: 'rgba(255,255,255,0.028)',
            }}
          >
            {workflow.map((step, index) => (
              <Box
                key={step}
                sx={{
                  minHeight: 76,
                  display: 'grid',
                  alignContent: 'center',
                  gap: 0.7,
                  px: 2,
                  py: 1.8,
                  borderRadius: 2.4,
                  bgcolor: index === 0 ? 'rgba(187,204,226,0.13)' : 'rgba(8,20,35,0.16)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <Typography sx={{ color: '#BBCCE2', fontWeight: 900, fontSize: '0.78rem' }}>
                  {String(index + 1).padStart(2, '0')}
                </Typography>
                <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '0.95rem' }}>{step}</Typography>
              </Box>
            ))}
          </Box>
        </RevealOnScroll>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(5, minmax(0, 1fr))',
            },
            gap: { xs: 2, md: 2.5 },
          }}
        >
          {capabilities.map((feature, index) => (
            <RevealOnScroll key={feature.title} delay={120 + index * 70} distance={34}>
              <Box
                sx={{
                  minHeight: '100%',
                  p: { xs: 2.5, md: 3 },
                  borderRadius: 3,
                  display: 'grid',
                  alignContent: 'start',
                  gap: 2,
                  bgcolor: 'rgba(255,255,255,0.042)',
                  border: '1px solid rgba(187,204,226,0.12)',
                  boxShadow: '0 18px 46px rgba(0, 0, 0, 0.12)',
                  transition:
                    'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), border-color 260ms ease, background-color 260ms ease, box-shadow 260ms ease, filter 260ms ease',
                  '&:hover': {
                    transform: 'translateY(-7px)',
                    bgcolor: 'rgba(187,204,226,0.075)',
                    borderColor: 'rgba(187,204,226,0.28)',
                    boxShadow: '0 24px 58px rgba(0, 0, 0, 0.20), inset 0 1px 0 rgba(255,255,255,0.06)',
                    filter: 'brightness(1.05)',
                  },
                  '&:hover .capability-icon': {
                    bgcolor: 'rgba(187,204,226,0.20)',
                    borderColor: 'rgba(187,204,226,0.34)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                <Box
                  className="capability-icon"
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: 2.4,
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: 'rgba(187,204,226,0.12)',
                    border: '1px solid rgba(187,204,226,0.18)',
                    transition: 'transform 260ms ease, background-color 260ms ease, border-color 260ms ease',
                  }}
                >
                  <Box
                    component="img"
                    src={feature.iconSrc}
                    alt={feature.title}
                    sx={{
                      width: 34,
                      height: 34,
                      objectFit: 'contain',
                      filter: 'brightness(0) invert(1)',
                    }}
                  />
                </Box>

                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: '1.05rem', mb: 1 }}>
                    {feature.title}
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.68)', lineHeight: 1.65, fontSize: '0.95rem' }}>
                    {feature.text}
                  </Typography>
                </Box>
              </Box>
            </RevealOnScroll>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
