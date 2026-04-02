// 1) Librerías externas
import { useNavigate } from 'react-router-dom';

// 2) MUI
import Box, { type BoxProps } from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

// ✅ Dejo tu ruta tal cual (aunque en Vite lo ideal es "/assets/...")
const products = [
  {
    id: 'man-3',
    name: 'Modelo 3',
    image: '../../../public/assets/images/machine/3-vias-manifold.png',
    category: 'Vias de Manifold',
  },
  {
    id: 'man-7',
    name: 'Modelo 7',
    image: '../../../public/assets/images/machine/7-vias-manifold.png',
    category: 'Vias de Manifold',
  },
];

export function CatalogProductsCarousel4({ sx, ...other }: BoxProps) {
  const navigate = useNavigate();

  const handleProductClick = (productId: string) => {
    navigate(`/catalogo/${productId}`);
  };

  return (
    <Box
      component="section"
      sx={{
        bgcolor: '#19304e',
        py: { xs: 6, md: 10 },
        overflow: 'visible',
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
          Vias de Manifold
        </Typography>

        {/* ✅ Grid centrado (NO repetición, NO loop) */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 420px)' },
            justifyContent: 'center',
            gap: 3,
            py: 2, // aire arriba/abajo para hover
          }}
        >
          {products.map((product) => (
            <Card
              key={product.id}
              onClick={() => handleProductClick(product.id)}
              sx={{
                width: { xs: '100%', md: 420 },
                maxWidth: 420,
                bgcolor: '#BBCCE2',
                borderRadius: 4,
                cursor: 'pointer',
                transition: 'transform 260ms ease, box-shadow 260ms ease',
                '&:hover': {
                  transform: 'translateY(-10px)',
                  boxShadow: '0 18px 38px rgba(0,0,0,0.22)',
                },
              }}
            >
              <CardMedia
                component="img"
                height="320"
                image={product.image}
                alt={product.name}
                draggable={false}
                sx={{
                  objectFit: 'cover',
                  objectPosition: 'center 70%',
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
      </Container>
    </Box>
  );
}
