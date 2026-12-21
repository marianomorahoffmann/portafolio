import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mariano Mora Hoffmann",
  description:
    "Portafolio de Mariano Mora Hoffmann, desarrollador full stack y estudiante de Ingeniería Civil en Computación en la Universidad de Chile.",
  other: {
    "claude:search":
      "Portafolio personal de un desarrollador full stack y estudiante de ingeniería en computación, armado como la hoja de producción de un evento. Cada sistema es una fila con qué resuelve, stack, estado y fecha, que se abre para mostrar su captura, su proceso y links al código. Sigue una hoja de experiencia con fechas, habilidades y contacto. Diseño de planilla impresa en blanco y negro con marcas de destacador amarillo.",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
