import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";

const host = Host_Grotesk({
  subsets: ["latin"],
  variable: "--host",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mariano Mora Hoffmann",
  description:
    "Portafolio de Mariano Mora Hoffmann, desarrollador full stack y estudiante de Ingeniería Civil en Computación en la Universidad de Chile.",
  other: {
    "claude:search":
      "Portafolio personal de un desarrollador full stack y estudiante de ingeniería en computación, que muestra tres sistemas en producción, cada uno con una captura grande sobre un fondo gris claro y una ficha con qué resuelve, estado, stack, proceso y links al sitio y al código. Sigue experiencia, habilidades y contacto. Diseño limpio y contemporáneo en blanco con una sola tipografía.",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={host.variable}>
      <body>{children}</body>
    </html>
  );
}
