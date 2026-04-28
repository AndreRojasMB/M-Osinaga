import type { MouseEvent } from 'react';
import type { BoxProps } from '@mui/material/Box';

import { animate } from 'animejs';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { RevealOnScroll } from 'src/components/reveal-on-scroll';

const vaporProducts = [
  {
    image: '/assets/images/icon/IM1.jpeg',
    label: 'Casa',
    caption: 'Generación compacta para proyectos residenciales premium.',
  },
  {
    image: '/assets/images/machine/saunas.png',
    label: 'Saunas',
    caption: 'Vapor estable, controlado y seguro para espacios de bienestar.',
  },
  {
    image: '/assets/images/machine/industria.png',
    label: 'Industria',
    caption: 'Soluciones robustas para operación continua y alto rendimiento.',
  },
];

const waterProducts = [
  {
    image: '/assets/images/icon/IM4.jpeg',
    label: 'Jacuzzis',
    caption: 'Calentamiento confiable para experiencias de hidroterapia.',
  },
  {
    image: '/assets/images/icon/IM5.jpeg',
    label: 'Piscinas',
    caption: 'Sistemas dimensionados para volumen, clima y frecuencia de uso.',
  },
  {
    image: '/assets/images/icon/IM6.jpeg',
    label: 'Duchas',
    caption: 'Agua caliente continua para proyectos de alto tránsito.',
  },
  {
    image: '/assets/images/icon/IM7.jpeg',
    label: 'Industria',
    caption: 'Intercambio térmico y calentamiento para procesos especializados.',
  },
];

const saunaProducts = [
  {
    image: '/assets/images/machine/sauna-home1.png',
    label: 'Cabina circular',
    caption: 'Una experiencia de sauna personal con presencia escultórica.',
  },
  {
    image: '/assets/images/machine/sauna-home2.png',
    label: 'Cabina rectangular',
    caption: 'Diseño sobrio, eficiente y fácil de integrar en espacios modernos.',
  },
];

const accessoryItems = [
  'Solenoide',
  'Manómetro',
  'Kit de control del nivel de agua',
  'Vías manifold',
  'Dispensador de vapor para hierbas y aromas',
  'Válvula de alivio',
  'Chispero',
  'Tarjeta electrónica',
  'Bomba de agua',
];

const personalizedServices = [
  'Diseño de proyecto',
  'Asesoría técnica',
  'Instalación',
  'Mantenimiento preventivo',
  'Mantenimiento correctivo',
];

type VisualCardItem = {
  image: string;
  label: string;
  caption: string;
};

type SectionVariant = 'product' | 'showcase';

export function HomeProductsSection({ sx, ...other }: BoxProps) {
  return (
    <Box
      component="section"
      id="catalogo"
      sx={{
        py: { xs: 8, md: 11 },
        position: 'relative',
        overflow: 'hidden',
        ...sx,
      }}
      {...other}
    >
      <Container maxWidth="xl">
        <SectionBlock
          eyebrow="Vapor y calor"
          title="Generadores de vapor e intercambiadores"
          items={vaporProducts}
          columns={{ xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' }}
        />

        <SectionBlock
          eyebrow="Agua caliente"
          title="Calentadores de agua"
          items={waterProducts}
          columns={{ xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' }}
        />

        <SectionBlock
          eyebrow="Sauna personal"
          title="Cabinas personales para sauna"
          items={saunaProducts}
          columns={{ xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }}
          variant="showcase"
        />

        <FinalSupportSection />
      </Container>
    </Box>
  );
}

type SectionBlockProps = {
  eyebrow: string;
  title: string;
  items: VisualCardItem[];
  columns: Record<string, string>;
  variant?: SectionVariant;
};

function SectionBlock({ eyebrow, title, items, columns, variant = 'product' }: SectionBlockProps) {
  const isShowcase = variant === 'showcase';

  return (
    <Box sx={{ mb: { xs: isShowcase ? 8 : 9, md: isShowcase ? 10 : 12 } }}>
      <RevealOnScroll>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: isShowcase ? '1fr' : '0.72fr 1fr' },
            gap: { xs: 1.4, md: 4 },
            alignItems: 'end',
            mb: { xs: isShowcase ? 2.5 : 3, md: isShowcase ? 4 : 4.5 },
          }}
        >
          <Box>
            <Typography
              sx={{
                color: '#BBCCE2',
                fontSize: '0.72rem',
                fontWeight: 900,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                mb: 1,
              }}
            >
              {eyebrow}
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: '#fff',
                fontSize: { xs: isShowcase ? '1.8rem' : '1.45rem', md: isShowcase ? '2.55rem' : '2.15rem' },
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: 0,
              }}
            >
              {title}
            </Typography>
          </Box>
        </Box>
      </RevealOnScroll>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: columns,
          gap: { xs: isShowcase ? 4 : 2, md: isShowcase ? 5 : 2.5 },
          alignItems: 'start',
        }}
      >
        {items.map((item, index) => (
          <RevealOnScroll key={item.label} delay={100 + index * 80} distance={34}>
            <VisualCard item={item} variant={variant} index={index} />
          </RevealOnScroll>
        ))}
      </Box>
    </Box>
  );
}

function VisualCard({ item, variant, index }: { item: VisualCardItem; variant: SectionVariant; index: number }) {
  const isShowcase = variant === 'showcase';

  if (isShowcase) {
    return (
      <Box
        onMouseEnter={handleCardEnter}
        onMouseLeave={handleCardLeave}
        sx={{
          minHeight: '100%',
          display: 'grid',
          gap: { xs: 2, md: 2.5 },
          transformOrigin: 'center center',
        }}
      >
        <Box
          component="img"
          src={item.image}
          alt={item.label}
          loading="lazy"
          sx={{
            width: '100%',
            height: { xs: 440, sm: 520, lg: 620 },
            objectFit: 'contain',
            objectPosition: 'center',
            display: 'block',
            filter: 'drop-shadow(0 28px 56px rgba(0,0,0,0.26))',
          }}
        />

        <Box sx={{ maxWidth: 520 }}>
          <Typography
            variant="h4"
            sx={{
              color: '#fff',
              fontWeight: 900,
              fontSize: { xs: '1.45rem', md: '1.85rem' },
              lineHeight: 1.12,
              mb: 1,
            }}
          >
            {item.label}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.66)', lineHeight: 1.6, fontSize: '0.98rem' }}>
            {item.caption}
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      onMouseEnter={handleCardEnter}
      onMouseLeave={handleCardLeave}
      sx={{
        minHeight: '100%',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 4,
        bgcolor: 'rgba(8,20,35,0.30)',
        border: '1px solid rgba(187,204,226,0.14)',
        boxShadow: '0 22px 58px rgba(0,0,0,0.17)',
        transformOrigin: 'center center',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          height: { xs: 250, sm: 270, md: 300 },
          overflow: 'hidden',
        }}
      >
        <Box
          component="img"
          src={item.image}
          alt={item.label}
          loading="lazy"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
            filter: 'saturate(0.94) contrast(1.04)',
            transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1), filter 700ms ease',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: 18,
            left: 18,
            px: 1.2,
            py: 0.65,
            borderRadius: '999px',
            bgcolor: 'rgba(8,20,35,0.58)',
            color: '#BBCCE2',
            border: '1px solid rgba(187,204,226,0.18)',
            fontSize: '0.72rem',
            fontWeight: 900,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </Box>
      </Box>

      <Box
        sx={{
          p: { xs: 2.3, md: 2.6 },
          display: 'grid',
          gap: 1.2,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            color: '#fff',
            fontWeight: 900,
            fontSize: { xs: '1.25rem', md: '1.45rem' },
            lineHeight: 1.12,
          }}
        >
          {item.label}
        </Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.66)', lineHeight: 1.6, fontSize: '0.95rem' }}>
          {item.caption}
        </Typography>
      </Box>
    </Box>
  );
}

function FinalSupportSection() {
  return (
    <RevealOnScroll distance={34}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '0.74fr 1fr' },
          gap: { xs: 4, md: 7 },
          alignItems: 'start',
          pt: { xs: 1, md: 2 },
        }}
      >
        <Box>
          <Typography
            sx={{
              color: '#BBCCE2',
              fontSize: '0.72rem',
              fontWeight: 900,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              mb: 1.2,
            }}
          >
            Implementación y soporte
          </Typography>
          <Typography
            variant="h3"
            sx={{ color: '#fff', fontWeight: 900, fontSize: { xs: '1.8rem', md: '2.6rem' }, lineHeight: 1.08 }}
          >
            Componentes y servicio técnico sin fricción.
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.66)', lineHeight: 1.7, mt: 2, maxWidth: 560 }}>
            Accesorios clave y acompañamiento técnico para mantener cada equipo operativo, instalado con criterio y
            preparado para trabajar desde el primer día.
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gap: { xs: 2.5, md: 3 },
          }}
        >
          <FeatureStrip eyebrow="Componentes" title="Accesorios para operación" items={accessoryItems} />
          <FeatureStrip eyebrow="Servicio técnico" title="Acompañamiento del proyecto" items={personalizedServices} />
        </Box>
      </Box>
    </RevealOnScroll>
  );
}

function FeatureStrip({ eyebrow, title, items }: { eyebrow: string; title: string; items: string[] }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '210px 1fr' },
        gap: { xs: 1.8, md: 3 },
        alignItems: 'start',
        py: { xs: 2.2, md: 2.6 },
        borderTop: '1px solid rgba(187,204,226,0.16)',
      }}
    >
      <Box>
        <Typography
          sx={{
            color: '#BBCCE2',
            fontSize: '0.68rem',
            fontWeight: 900,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            mb: 0.8,
          }}
        >
          {eyebrow}
        </Typography>
        <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: '1.08rem', lineHeight: 1.25 }}>{title}</Typography>
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {items.map((item, index) => (
          <RevealOnScroll key={item} delay={60 + index * 28} distance={16}>
            <Box
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                minHeight: 44,
                px: 1.55,
                py: 1,
                borderRadius: '999px',
                bgcolor: 'rgba(187,204,226,0.09)',
                border: '1px solid rgba(187,204,226,0.14)',
                color: '#faf7f2',
                fontSize: '0.88rem',
                fontWeight: 800,
                transformOrigin: 'center center',
              }}
            >
              <Box
                sx={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#19304e',
                  bgcolor: '#BBCCE2',
                  fontSize: '0.64rem',
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                {String(index + 1).padStart(2, '0')}
              </Box>
              {item}
            </Box>
          </RevealOnScroll>
        ))}
      </Box>
    </Box>
  );
}

function handleCardEnter(event: MouseEvent<HTMLElement>) {
  animate(event.currentTarget, {
    y: -6,
    scale: 1.012,
    duration: 320,
    ease: 'outCubic',
  });
}

function handleCardLeave(event: MouseEvent<HTMLElement>) {
  animate(event.currentTarget, {
    y: 0,
    scale: 1,
    duration: 500,
    ease: 'outExpo',
  });
}
