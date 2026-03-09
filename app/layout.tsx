// CHEMIN : routing-demo/app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header style={{ backgroundColor: "lightblue", padding: "1rem" }}>
          <p>Header Global</p>
        </header>

        {children} {/* C'est ici que tes pages et sous-layouts s'afficheront */}

        <footer style={{ backgroundColor: "ghostwhite", padding: "1rem" }}>
          <p>Footer Global</p>
        </footer>
      </body>
    </html>
  );
}