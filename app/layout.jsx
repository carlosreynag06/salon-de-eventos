export const metadata = {
  title: "Salón de Eventos Carrusel del Amor",
  description: "Salón de eventos en Puerto Plata, República Dominicana.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
