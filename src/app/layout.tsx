import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { lgaInfo } from '@/lib/data';
import { ThemeProvider } from "next-themes";
import { AuthProvider } from '@/contexts/AuthContext'; // Import AuthProvider


const geistSans = GeistSans;

export const metadata: Metadata = {
  title: `${lgaInfo.name || 'LGA'} Hub`,
  description: `Official Management Website for ${lgaInfo.name || 'the Local Government Area'}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} font-sans antialiased`}>
        <AuthProvider> {/* Wrap with AuthProvider */}
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
