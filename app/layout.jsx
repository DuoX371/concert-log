import "./globals.css";

export const metadata = { title: "DuoX Concert Log", description: "Concerts I've been to." };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
