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
    id: 'disp-D',
    name: 'Modelo 1',
    image: '../../../public/assets/images/machine/dispensador-hierba.png',
    category: 'Dispensador de Hierba',
  },
];

export function CatalogProductsCarousel5({ sx, ...other }: BoxProps) {
  const navigate = useNavigate();

  const handleProductClick = (productId: string) => {
    navigate(`/catalogo/${productId}`);
  };

  const product = products[0];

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
          Dispensador de vapor para la hierba y escencias
        </Typography>

        {/* ✅ Contenedor “premium” centrado */}
        <Box
          sx={{
            position: 'relative',
            overflow: 'visible',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              overflow: 'visible',
              py: 2, // aire arriba/abajo para hover
              width: '100%',
            }}
          >
            <Card
              onClick={() => handleProductClick(product.id)}
              sx={{
                minWidth: { xs: 280, md: 420 }, // un poquito más ancho en desktop para que “se sienta premium”
                maxWidth: { xs: 280, md: 420 },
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
                  objectFit: 'cover', // ✅ mismo enfoque que tus otros carouseles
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
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
