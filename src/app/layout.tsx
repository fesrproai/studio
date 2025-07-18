
import type {Metadata} from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { AuthProvider } from '@/contexts/auth-context';
import { FontSizeProvider } from '@/contexts/font-size-context'; // Added
import { Toaster } from "@/components/ui/toaster";

const isProd = process.env.NODE_ENV === 'production';

export const metadata: Metadata = {
  title: 'HematoGO',
  description: 'Compañero interactivo para el estudio de la Hematología Clínica',
  ...(isProd && { manifest: '/manifest.webmanifest' })
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&family=Belleza&display=swap"
          as="style"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&family=Belleza&display=swap"
        />
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Inter&display=swap"
          as="style"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          <ThemeProvider>
            <FontSizeProvider> {/* Added */}
              {children}
              <Toaster />
            </FontSizeProvider> {/* Added */}
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
