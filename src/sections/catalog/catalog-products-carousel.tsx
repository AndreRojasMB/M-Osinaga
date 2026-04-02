// 1) Librerías externas
import { useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

// 2) MUI
import Box, { type BoxProps } from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

// ✅ Recomendado en Vite: si está en /public/assets/... se referencia así:
const products = [
  {
    id: '20-40',
    name: 'Modelo 20-40',
    image: '/assets/images/machine/generador-vapor-20-40.png',
    category: 'Generador de Vapor',
  },
  {
    id: '30-60',
    name: 'Modelo 30-60',
    image: '/assets/images/machine/generador-vapor-30-60.png',
    category: 'Generador de Vapor',
  },
  {
    id: '39-90',
    name: 'Modelo 39-90',
    image: '/assets/images/machine/generador-vapor-30-90.png',
    category: 'Generador de Vapor',
  },
  {
    id: '55-150',
    name: 'Modelo 55-150',
    image: '/assets/images/machine/generador-vapor-44-120.png',
    category: 'Generador de Vapor',
  },
  {
    id: '44-120',
    name: 'Modelo 44-120',
    image: '/assets/images/machine/generador-vapor-55-150.png',
    category: 'Calentador de Agua',
  },
  {
    id: '60-180',
    name: 'Modelo 60-180',
    image: '/assets/images/machine/generador-vapor-60-180.png',
    category: 'Calentador de Agua',
  },
  {
    id: '60-180-reforzado',
    name: 'Modelo 60-180 Reforzado',
    image: '/assets/images/machine/generador-vapor-60-180-reforzado.png',
    category: 'Calentador de Agua',
  },
];

const DRAG_THRESHOLD = 10; // px (evita click accidental)
const RESUME_AUTOSCROLL_MS = 700;

// Auto-scroll (base)
const BASE_SPEED = 0.8; // velocidad normal
const IDLE_SPEED = 1.35; // velocidad cuando el usuario no interactúa
const IDLE_AFTER_MS = 2200; // tiempo sin interacción para acelerar

// Apple feel (lerp)
const LERP = 0.10; // 0.08–0.14 recomendado (más alto = más “snappy”)

// ----------------------------------------------------------------------

export function CatalogProductsCarousel({ sx, ...other }: BoxProps) {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Momentum
  const velocityRef = useRef(0);
  const lastPosRef = useRef(0);
  const lastTimeRef = useRef(0);
  const momentumAnimationRef = useRef<number | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [dragDistance, setDragDistance] = useState(0);

  // ✅ robusto para bloquear click si hubo drag
  const didDragRef = useRef(false);

  // ✅ interacción / idle
  const lastInteractionRef = useRef<number>(Date.now());
  const isPointerInsideRef = useRef(false);

  // ✅ Apple feel (lerp) - target vs actual
  const targetScrollLeftRef = useRef<number>(0);

  // Triplicamos para loop perfecto
  const triplicatedProducts = [...products, ...products, ...products];

  const handleProductClick = (productId: string) => {
    if (!didDragRef.current && Math.abs(dragDistance) < DRAG_THRESHOLD) {
      navigate(`/catalogo/${productId}`);
    }
  };

  const markInteraction = () => {
    lastInteractionRef.current = Date.now();
  };

  const stopMomentum = () => {
    if (momentumAnimationRef.current !== null) {
      cancelAnimationFrame(momentumAnimationRef.current);
      momentumAnimationRef.current = null;
    }
  };

  // Momentum después de soltar
  const applyMomentum = () => {
    const container = scrollRef.current;
    if (!container) return;

    const friction = 0.95;
    const minVelocity = 0.1;

    const animate = () => {
      const el = scrollRef.current;
      if (!el) return;

      velocityRef.current *= friction;

      if (Math.abs(velocityRef.current) > minVelocity) {
        el.scrollLeft += velocityRef.current;

        // mantener target alineado para que el auto-scroll no “salte”
        targetScrollLeftRef.current = el.scrollLeft;

        momentumAnimationRef.current = requestAnimationFrame(animate);
      } else {
        velocityRef.current = 0;
        stopMomentum();
        setTimeout(() => setIsAutoScrolling(true), RESUME_AUTOSCROLL_MS);
      }
    };

    animate();
  };

  // -------------------------
  // Mouse drag

  const handleMouseDown = (e: React.MouseEvent) => {
    const container = scrollRef.current;
    if (!container) return;

    stopMomentum();
    markInteraction();

    e.preventDefault();
    setIsDragging(true);
    setIsAutoScrolling(false);

    didDragRef.current = false;
    setDragDistance(0);
    velocityRef.current = 0;

    setStartX(e.clientX);
    setScrollLeft(container.scrollLeft);

    lastPosRef.current = e.clientX;
    lastTimeRef.current = Date.now();

    // ✅ no tocar overflow del body (evita “saltos”/scrollbar)
    document.body.style.userSelect = 'none';
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const container = scrollRef.current;
    if (!isDragging || !container) return;

    e.preventDefault();
    markInteraction();

    const currentTime = Date.now();
    const deltaTime = currentTime - lastTimeRef.current;
    const currentX = e.clientX;
    const deltaX = currentX - startX;

    if (Math.abs(deltaX) > DRAG_THRESHOLD) didDragRef.current = true;

    if (deltaTime > 0) {
      velocityRef.current = ((currentX - lastPosRef.current) / deltaTime) * 16;
    }

    setDragDistance(deltaX);
    container.scrollLeft = scrollLeft - deltaX;

    // mantener target en sync
    targetScrollLeftRef.current = container.scrollLeft;

    lastPosRef.current = currentX;
    lastTimeRef.current = currentTime;
  };

  const endDrag = () => {
    if (!isDragging) return;

    setIsDragging(false);
    document.body.style.userSelect = '';

    if (Math.abs(velocityRef.current) > 1) {
      applyMomentum();
    } else {
      setTimeout(() => setIsAutoScrolling(true), 1000);
    }
  };

  const handleMouseUp = () => endDrag();
  const handleMouseLeave = () => {
    // si estaba arrastrando, suelta
    endDrag();

    // reanuda si el puntero sale
    isPointerInsideRef.current = false;
    setIsAutoScrolling(true);
  };

  const handleMouseEnter = () => {
    isPointerInsideRef.current = true;
    // pausa al hover si NO está arrastrando (pro feel)
    if (!isDragging) setIsAutoScrolling(false);
  };

  // -------------------------
  // Touch (pausar al tocar)

  const handleTouchStart = (e: React.TouchEvent) => {
    const container = scrollRef.current;
    if (!container) return;

    stopMomentum();
    markInteraction();

    setIsDragging(true);
    setIsAutoScrolling(false);

    didDragRef.current = false;
    setDragDistance(0);
    velocityRef.current = 0;

    const touch = e.touches[0];
    setStartX(touch.clientX);
    setScrollLeft(container.scrollLeft);

    lastPosRef.current = touch.clientX;
    lastTimeRef.current = Date.now();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const container = scrollRef.current;
    if (!isDragging || !container) return;

    markInteraction();

    const touch = e.touches[0];
    const currentTime = Date.now();
    const deltaTime = currentTime - lastTimeRef.current;
    const currentX = touch.clientX;
    const deltaX = currentX - startX;

    if (Math.abs(deltaX) > DRAG_THRESHOLD) didDragRef.current = true;

    if (deltaTime > 0) {
      velocityRef.current = ((currentX - lastPosRef.current) / deltaTime) * 16;
    }

    setDragDistance(deltaX);
    container.scrollLeft = scrollLeft - deltaX;

    targetScrollLeftRef.current = container.scrollLeft;

    lastPosRef.current = currentX;
    lastTimeRef.current = currentTime;
  };

  const handleTouchEnd = () => {
    endDrag();
    // reanuda después de un ratito
    setTimeout(() => setIsAutoScrolling(true), RESUME_AUTOSCROLL_MS);
  };

  // -------------------------
  // Auto-scroll con “Apple feel” (lerp) + aceleración idle + loop perfecto

  useEffect(() => {
    let rafId: number | null = null;

    const tick = () => {
      const el = scrollRef.current;
      if (!el) return;

      // loop width
      const oneSetWidth = el.scrollWidth / 3;

      // si todavía no hay ancho, reintenta
      if (!oneSetWidth || Number.isNaN(oneSetWidth)) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      // si auto-scroll está activo, avanza target (no el scroll directo)
      if (isAutoScrolling && !isDragging) {
        const now = Date.now();
        const idle = now - lastInteractionRef.current;
        const speed = idle > IDLE_AFTER_MS ? IDLE_SPEED : BASE_SPEED;

        targetScrollLeftRef.current += speed;
      } else {
        // si no hay autoscroll, que el target siga al scroll actual
        targetScrollLeftRef.current = el.scrollLeft;
      }

      // ✅ LERP (Apple feel): acercamos scroll actual al target
      const current = el.scrollLeft;
      const target = targetScrollLeftRef.current;
      const next = current + (target - current) * LERP;

      el.scrollLeft = next;

      // ✅ Loop infinito: mantenemos dentro del “set medio”
      const s = el.scrollLeft;

      if (s >= oneSetWidth * 2) {
        el.scrollLeft = oneSetWidth + (s - oneSetWidth * 2);
        targetScrollLeftRef.current = el.scrollLeft;
      } else if (s <= 0) {
        el.scrollLeft = oneSetWidth + s;
        targetScrollLeftRef.current = el.scrollLeft;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isAutoScrolling, isDragging]);

  // -------------------------
  // ✅ Auto-scroll arranca al cargar (fix + requestAnimationFrame x2)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    setIsAutoScrolling(true);
    lastInteractionRef.current = Date.now();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const oneSetWidth = el.scrollWidth / 3;
        el.scrollLeft = oneSetWidth;
        targetScrollLeftRef.current = el.scrollLeft;
      });
    });

    return () => {
      document.body.style.userSelect = '';
      stopMomentum();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Box
      component="section"
      sx={{
        bgcolor: '#19304e',
        py: { xs: 6, md: 10 },
        overflowX: 'hidden',
        overflowY: 'visible',
        ...sx,
      }}
      {...other}
    >
      <Container maxWidth="xl">
        <Typography
          variant="h3"
          sx={{
            fontSize: { xs: '1.8rem', md: '2.5rem' },
            fontWeight: 700,
            color: '#ffffff',
            mb: 6,
            textAlign: 'left',
          }}
        >
          Generadores de vapor
        </Typography>

        <Box
          sx={{
            position: 'relative',
            overflow: 'visible',

            '&::before': {
              content: '""',
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: 100,
              background: 'linear-gradient(to right, #19304e, transparent)',
              zIndex: 2,
              pointerEvents: 'none',
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: 100,
              background: 'linear-gradient(to left, #19304e, transparent)',
              zIndex: 2,
              pointerEvents: 'none',
            },
          }}
        >
          <Box
            ref={scrollRef}
            onMouseEnter={handleMouseEnter}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            sx={{
              display: 'flex',
              gap: 3,
              overflowX: 'auto',
              overflowY: 'visible',
              py: 2, // ✅ evita que el hover se “corte” arriba

              scrollBehavior: isDragging ? 'auto' : 'auto', // lerp ya suaviza: mejor no pelear con smooth
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none',
              touchAction: 'pan-y pinch-zoom',
              WebkitOverflowScrolling: 'touch',

              '&::-webkit-scrollbar': { display: 'none' },
              msOverflowStyle: 'none',
              scrollbarWidth: 'none',
            }}
          >
            {triplicatedProducts.map((product, index) => (
              <Card
                key={`${product.id}-${index}`}
                onClick={() => handleProductClick(product.id)}
                sx={{
                  minWidth: { xs: 280, md: 350 },
                  maxWidth: { xs: 280, md: 350 },
                  flexShrink: 0,
                  bgcolor: '#BBCCE2',
                  borderRadius: 4,
                  transition: isDragging ? 'none' : 'transform 260ms ease, box-shadow 260ms ease',
                  cursor: isDragging ? 'grabbing' : 'pointer',

                  '&:hover': {
                    transform: isDragging ? 'none' : 'translateY(-10px)',
                    boxShadow: isDragging ? 'none' : '0 18px 38px rgba(0,0,0,0.22)',
                  },

                  // mientras arrastras no clickeas
                  '& *': {
                    pointerEvents: isDragging ? 'none' : 'auto',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="300"
                  image={product.image}
                  alt={product.name}
                  draggable={false}
                  sx={{
                    objectFit: 'cover',
                    userSelect: 'none',
                    pointerEvents: 'none',
                  }}
                />

                <CardContent
                  sx={{
                    bgcolor: '#faf7f2',
                    textAlign: 'center',
                    py: 3,
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      color: '#19304e',
                      fontWeight: 600,
                      fontSize: '1.5rem',
                      userSelect: 'none',
                    }}
                  >
                    {product.name}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: '#385882',
                      fontSize: '1.2rem',
                      mt: 0.5,
                      userSelect: 'none',
                    }}
                  >
                    {product.category}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
