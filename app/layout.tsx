import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Snoopappy Experience',
  description: 'A creative lab built around Barra, Nafas, and Gowa.'
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
