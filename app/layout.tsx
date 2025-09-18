import './globals.css';

export const metadata = {
  title: 'PDi Test App',
  description: 'Base mini app testbed',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
