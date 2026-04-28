import type { Theme, SxProps } from '@mui/material/styles';

import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

interface HomeNavbarProps {
  sx?: SxProps<Theme>;
}

export function HomeNavbar({ sx }: HomeNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Nosotros', href: '#nosotros', type: 'scroll' },
    { label: 'Catálogo', href: '/catalogo', type: 'route' },
    { label: 'Servicios', href: '/servicios', type: 'route' },
    { label: 'Contáctanos', href: '#footer', type: 'scroll' },
  ];

  const handleNavigation = (item: { label: string; href: string; type: string }) => {
    if (item.type === 'route') {
      navigate(item.href);
    } else if (item.type === 'scroll') {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const element = document.querySelector(item.href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.querySelector(item.href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        bgcolor: scrolled ? 'rgba(10, 27, 47, 0.18)' : 'transparent',
        backgroundImage: scrolled
          ? 'linear-gradient(180deg, rgba(10, 27, 47, 0.22) 0%, rgba(14, 37, 64, 0.14) 100%)'
          : 'none',
        boxShadow: scrolled ? '0 10px 28px rgba(6, 18, 31, 0.12)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(187, 204, 226, 0.14)'
          : '1px solid transparent',
        transition: 'all 0.3s ease-in-out',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        ...sx,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          sx={{
            justifyContent: { xs: 'center', md: 'space-between' },
            flexDirection: { xs: 'column', md: 'row' },
            gap: { xs: 1, md: 0 },
            py: { xs: 1.25, md: 0 },
            minHeight: { xs: 'auto', md: 10 },
          }}
        >
          <Box
            onClick={() => navigate('/')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              animation: 'slideInLeft 0.8s ease-out',
              '@keyframes slideInLeft': {
                from: { opacity: 0, transform: 'translateX(-50px)' },
                to: { opacity: 1, transform: 'translateX(0)' },
              },
            }}
          >
            <Box
              component="img"
              src="/assets/icons/workspaces/logo-osinaga.png"
              alt="Logo Osinaga"
              sx={{
                height: { xs: 54, md: 100 },
                width: 'auto',
              }}
            />
          </Box>

          <Box
            sx={{
              width: { xs: '100%', md: 'auto' },
              display: 'flex',
              gap: { xs: 0.35, md: 1 },
              rowGap: 0.7,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {navItems.map((item, index) => {
              const isActive =
                (item.type === 'route' && location.pathname === item.href) ||
                (item.type === 'scroll' && location.pathname === '/' && index === 0);

              return (
                <Button
                  key={item.label}
                  onClick={() => handleNavigation(item)}
                  sx={{
                    color: isActive ? '#1D2E4A' : '#faf7f2',
                    minWidth: 0,
                    px: { xs: 0.85, sm: 2.1, md: 7 },
                    py: { xs: 0.9, md: 2 },
                    borderRadius: 8,
                    fontSize: { xs: 11.2, sm: 13, md: 15 },
                    fontWeight: 600,
                    textTransform: 'none',
                    transition: 'all 0.3s ease',
                    animation: `fadeIn 0.5s ease-out ${index * 0.1}s backwards`,
                    '@keyframes fadeIn': {
                      from: { opacity: 0, transform: 'translateY(-10px)' },
                      to: { opacity: 1, transform: 'translateY(0)' },
                    },
                    bgcolor: isActive ? '#BBCCE2' : 'transparent',
                    '&:hover': {
                      bgcolor: '#BBCCE2',
                      color: '#1D2E4A',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>

          <Box
            sx={{
              width: 45,
              height: 45,
              bgcolor: '#BBCCE2',
              borderRadius: '50%',
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'scale(1.1)',
              },
            }}
          >
            <Typography sx={{ color: '#19304e', fontSize: 12, fontWeight: 900 }}>OS</Typography>
          </Box>
        </Toolbar>

        <Box
          sx={{
            height: '2px',
            width: { xs: '100%', md: '950px' },
            bgcolor: '#BBCCE2',
            mx: 'auto',
            mr: { xs: 0, md: 25 },
            mb: 0,
            opacity: scrolled ? 0.82 : 0.72,
            transition: 'opacity 0.3s ease-in-out',
          }}
        />
      </Container>
    </AppBar>
  );
}
