export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main style={{ padding: "20px" }}>
      <h1> Blog</h1>
      {children}
    </main>
  );
}
