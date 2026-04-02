import * as React from "react";
import Box from "@mui/material/Box";

type BackgroundSectionProps = React.ComponentProps<typeof Box> & {
  variant?: "default" | "hero" | "soft";
};

export default function BackgroundSection({
  variant = "default",
  sx,
  children,
  ...other
}: BackgroundSectionProps) {
  const variants = {
    default: {
      // Azul profundo con gradiente diagonal + leve iluminación
      base: "linear-gradient(135deg, #0e2540 0%, #19304e 45%, #0b1b30 100%)",
      glow1: "radial-gradient(600px 300px at 20% 20%, rgba(92, 160, 255, 0.18), transparent 60%)",
      glow2: "radial-gradient(700px 380px at 80% 30%, rgba(0, 210, 255, 0.12), transparent 65%)",
      grid: "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
      vignette: "radial-gradient(1200px 600px at 50% 0%, rgba(0,0,0,0.10), rgba(0,0,0,0.55))",
    },
    hero: {
      // Más contraste para portadas (hero)
      base: "linear-gradient(135deg, #0a1b2f 0%, #17365b 55%, #081423 100%)",
      glow1: "radial-gradient(700px 360px at 18% 18%, rgba(255,255,255,0.14), transparent 60%)",
      glow2: "radial-gradient(900px 520px at 75% 25%, rgba(92, 160, 255, 0.20), transparent 65%)",
      grid: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
      vignette: "radial-gradient(1300px 700px at 50% 0%, rgba(0,0,0,0.05), rgba(0,0,0,0.60))",
    },
    soft: {
      // Secciones más tranquilas (menos dramático)
      base: "linear-gradient(180deg, #173454 0%, #19304e 60%, #132a44 100%)",
      glow1: "radial-gradient(560px 260px at 15% 30%, rgba(92, 160, 255, 0.12), transparent 60%)",
      glow2: "radial-gradient(640px 320px at 85% 35%, rgba(255,255,255,0.06), transparent 60%)",
      grid: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      vignette: "radial-gradient(1100px 600px at 50% 0%, rgba(0,0,0,0.06), rgba(0,0,0,0.40))",
    },
  }[variant];

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        bgcolor: "#19304e",
        overflowX: "hidden",
        overflowY: "visible",
        py: { xs: 6, md: 10 },

        // Capa base
        backgroundImage: variants.base,

        // Capas decorativas (glows + grid + vignette)
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage: `${variants.glow1}, ${variants.glow2}, ${variants.grid}`,
          backgroundSize: "auto, auto, 48px 48px, 48px 48px",
          backgroundPosition: "center, center, top left, top left",
          opacity: 1,
        },

        // Viñeta + “acabado”
        "&::after": {
          content: '""',
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage: variants.vignette,
          mixBlendMode: "multiply",
          opacity: 1,
        },

        // Asegura que el contenido quede encima
        "& > *": { position: "relative", zIndex: 1 },

        ...sx,
      }}
      {...other}
    >
      {children}
    </Box>
  );
}