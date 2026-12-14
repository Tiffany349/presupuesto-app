import "./globals.css";
import { PresupuestoProvider } from "../context/PresupuestoContext";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <PresupuestoProvider>
          {children}
        </PresupuestoProvider>
      </body>
    </html>
  );
}
