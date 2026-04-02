import type { BoxProps } from '@mui/material/Box';

import { useEffect, useMemo, useRef, useState } from 'react';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

interface ProductDetailHeroProps extends BoxProps {
  product: {
    name: string;
    category: string;
    description: string;
    images: string[];
    specifications: { label: string; value: string }[];
  };
}

export function ProductDetailHero({ product, sx, ...other }: ProductDetailHeroProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  // -------------------------
  // Zoom (lens) refs
  const zoomWrapRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);

  const rafRef = useRef<number | null>(null);
  const [zooming, setZooming] = useState(false);

  const LENS_SIZE = 130;     // ajusta tamaño del lente
  const ZOOM_FACTOR = 2.6;   // ajusta potencia del zoom
  const RESULT_SIZE = 340;   // tamaño del cuadro zoom

  const currentImage = useMemo(() => product.images[selectedImage], [product.images, selectedImage]);

  // Crear/actualizar background del result cuando cambie imagen
  useEffect(() => {
    const img = imgRef.current;
    const result = resultRef.current;
    if (!img || !result) return;

    // background image
    result.style.backgroundImage = `url('${currentImage}')`;
    result.style.backgroundRepeat = 'no-repeat';

    // background size = tamaño del render * zoom
    // Nota: usamos getBoundingClientRect para el tamaño real en pantalla
    const r = img.getBoundingClientRect();
    result.style.backgroundSize = `${r.width * ZOOM_FACTOR}px ${r.height * ZOOM_FACTOR}px`;
  }, [currentImage]);

  const stopRaf = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
  };

  const onMove = (clientX: number, clientY: number) => {
    stopRaf();
    rafRef.current = requestAnimationFrame(() => {
      const wrap = zoomWrapRef.current;
      const img = imgRef.current;
      const lens = lensRef.current;
      const result = resultRef.current;
      if (!wrap || !img || !lens || !result) return;

      const wrapRect = wrap.getBoundingClientRect();
      const imgRect = img.getBoundingClientRect();

      // Mouse dentro del área de la imagen (relativo al wrap)
      const x = clientX - imgRect.left;
      const y = clientY - imgRect.top;

      const half = LENS_SIZE / 2;

      // Clamp dentro de la imagen
      const lx = Math.max(half, Math.min(x, imgRect.width - half));
      const ly = Math.max(half, Math.min(y, imgRect.height - half));

      // Lente: posición relativa al wrap (no al viewport)
      // Como la imagen está dentro del wrap, la diferencia entre rects sirve
      const offsetX = imgRect.left - wrapRect.left;
      const offsetY = imgRect.top - wrapRect.top;

      lens.style.left = `${offsetX + (lx - half)}px`;
      lens.style.top = `${offsetY + (ly - half)}px`;
      lens.style.opacity = '1';

      // Background position del result
      const bgX = (lx / imgRect.width) * (imgRect.width * ZOOM_FACTOR - RESULT_SIZE);
      const bgY = (ly / imgRect.height) * (imgRect.height * ZOOM_FACTOR - RESULT_SIZE);
      result.style.backgroundPosition = `-${bgX}px -${bgY}px`;

      // Colocar result a derecha o izquierda según espacio
      const vw = window.innerWidth;
      const margin = 16;
      const preferRight = imgRect.right + RESULT_SIZE + margin < vw;

      const left = preferRight ? imgRect.right + margin : imgRect.left - RESULT_SIZE - margin;
      const top = imgRect.top + (imgRect.height - RESULT_SIZE) / 2;

      result.style.left = `${Math.max(8, left)}px`;
      result.style.top = `${Math.max(8, top)}px`;
      result.style.opacity = '1';
      result.style.transform = 'scale(1)';
    });
  };

  const onEnter = () => {
    setZooming(true);
  };

  const onLeave = () => {
    setZooming(false);
    stopRaf();
    if (lensRef.current) lensRef.current.style.opacity = '0';
    if (resultRef.current) {
      resultRef.current.style.opacity = '0';
      resultRef.current.style.transform = 'scale(0.92)';
    }
  };

  // Cleanup
  useEffect(() => () => stopRaf(), []);

  return (
    <Box
      sx={{
        // Si el minHeight te está “metiendo aire”, bájalo un poco:
        // minHeight: '90vh',
        minHeight: { xs: 'auto', md: 'auto' },
        display: 'flex',
        alignItems: 'flex-start', // ✅ antes center
        bgcolor: '#19304e',
        pt: { xs: 12, md: 15 },
        pb: { xs: 6, md: 8 },
        ...sx,
      }}
      {...other}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.2fr 1fr' },
            gap: { xs: 4, md: 8 },
            alignItems: 'start', // ✅ clave para nivelar chip con imagen
          }}
        >
          {/* IZQUIERDA - Galería */}
          <Box
            sx={{
              animation: 'slideInLeft 0.8s ease-out',
              '@keyframes slideInLeft': {
                from: { opacity: 0, transform: 'translateX(-50px)' },
                to: { opacity: 1, transform: 'translateX(0)' },
              },
            }}
          >
            {/* Imagen principal + zoom */}
            <Box
              ref={zoomWrapRef}
              onMouseEnter={onEnter}
              onMouseLeave={onLeave}
              onMouseMove={(e) => zooming && onMove(e.clientX, e.clientY)}
              sx={{
                position: 'relative',
                borderRadius: 4,
                overflow: 'hidden',
                mb: 2,
                bgcolor: '#BBCCE2',
                aspectRatio: '4/3',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                cursor: { md: 'zoom-in' },

                // En móvil no queremos zoom
                '@media (hover: none)': {
                  cursor: 'default',
                },
              }}
            >
              <Box
                component="img"
                ref={imgRef}
                src={currentImage}
                alt={product.name}
                sx={{
                  width: '100%',
                  height: '100%',

                  // ✅ “profundidad” (ver más completo)
                  objectFit: 'contain',
                  objectPosition: 'center',
                  transform: 'scale(0.92)',

                  transition: 'transform 0.35s ease',
                  '@media (hover: hover)': {
                    '&:hover': {
                      transform: 'scale(0.95)', // leve “premium”
                    },
                  },
                }}
              />

              {/* Flechas si hay varias */}
              {product.images.length > 1 && (
                <>
                  <IconButton
                    onClick={() => setSelectedImage((p) => (p === 0 ? product.images.length - 1 : p - 1))}
                    sx={{
                      position: 'absolute',
                      left: 16,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255, 255, 255, 0.9)',
                      '&:hover': { bgcolor: 'white' },
                      zIndex: 3,
                    }}
                  >
                    ←
                  </IconButton>
                  <IconButton
                    onClick={() => setSelectedImage((p) => (p === product.images.length - 1 ? 0 : p + 1))}
                    sx={{
                      position: 'absolute',
                      right: 16,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255, 255, 255, 0.9)',
                      '&:hover': { bgcolor: 'white' },
                      zIndex: 3,
                    }}
                  >
                    →
                  </IconButton>
                </>
              )}

              {/* Lente */}
              <Box
                ref={lensRef}
                sx={{
                  position: 'absolute',
                  width: LENS_SIZE,
                  height: LENS_SIZE,
                  borderRadius: '50%',
                  border: '3px solid rgba(187, 204, 226, 0.95)',
                  bgcolor: 'rgba(187, 204, 226, 0.18)',
                  boxShadow: '0 0 30px rgba(0,0,0,0.25)',
                  pointerEvents: 'none',
                  opacity: 0,
                  transition: 'opacity 0.15s ease',
                  zIndex: 4,

                  // ❗ desactiva en móviles
                  '@media (hover: none)': { display: 'none' },
                }}
              />

              {/* Result (zoom) */}
              <Box
                ref={resultRef}
                sx={{
                  position: 'fixed',
                  width: RESULT_SIZE,
                  height: RESULT_SIZE,
                  borderRadius: 3,
                  border: '1px solid rgba(255,255,255,0.2)',
                  bgcolor: '#fff',
                  boxShadow: '0 25px 60px rgba(0,0,0,0.35)',
                  opacity: 0,
                  transform: 'scale(0.92)',
                  transition: 'opacity 0.15s ease, transform 0.15s ease',
                  zIndex: 2000,
                  overflow: 'hidden',
                  pointerEvents: 'none',

                  // ❗ desactiva en móviles
                  '@media (hover: none)': { display: 'none' },
                }}
              />
            </Box>

            {/* Miniaturas */}
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              {product.images.map((image, index) => (
                <Box
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: 2,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: selectedImage === index ? '3px solid #BBCCE2' : '3px solid transparent',
                    transition: 'all 0.3s ease',
                    opacity: selectedImage === index ? 1 : 0.6,
                    '&:hover': { opacity: 1, transform: 'translateY(-4px)' },
                  }}
                >
                  <Box component="img" src={image} alt={`${product.name} ${index + 1}`} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
              ))}
            </Box>
          </Box>

          {/* DERECHA - Info */}
          <Box
            sx={{
              animation: 'slideInRight 0.8s ease-out',
              '@keyframes slideInRight': {
                from: { opacity: 0, transform: 'translateX(50px)' },
                to: { opacity: 1, transform: 'translateX(0)' },
              },

              // ✅ cero padding arriba para que el chip arranque alineado con la imagen
              pt: 0,
            }}
          >
            <Chip
              label={product.category}
              sx={{
                bgcolor: '#BBCCE2',
                color: '#19304e', // ✅ mejor contraste que blanco
                fontWeight: 700,
                mb: 2,
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                fontWeight: 700,
                color: '#ffffff',
                mb: 3,
              }}
            >
              {product.name}
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: '1rem', md: '1.2rem' },
                color: '#D6C5B5',
                lineHeight: 1.8,
                mb: 4,
              }}
            >
              {product.description}
            </Typography>

            {/* Specs... (tu bloque igual) */}
            <Box
              sx={{
                bgcolor: 'rgba(187, 204, 226, 0.1)',
                borderRadius: 3,
                p: 3,
                border: '1px solid rgba(187, 204, 226, 0.2)',
              }}
            >
              <Typography variant="h6" sx={{ color: '#faf7f2', fontWeight: 700, mb: 2 }}>
                Especificaciones Técnicas
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {product.specifications.map((spec, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 2,
                      pb: 1.5,
                      borderBottom: index < product.specifications.length - 1 ? '1px solid rgba(187, 204, 226, 0.2)' : 'none',

                      // ✅ en móvil mejor apilar
                      flexDirection: { xs: 'column', sm: 'row' },
                      alignItems: { xs: 'flex-start', sm: 'center' },
                    }}
                  >
                    <Typography sx={{ color: '#BBCCE2', fontWeight: 500 }}>
                      {spec.label}:
                    </Typography>
                    <Typography sx={{ color: '#faf7f2', fontWeight: 600 }}>
                      {spec.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
