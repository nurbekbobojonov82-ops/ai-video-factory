export const metadata = {
  title: "AI Video Factory",
  description:
    "AI-powered platform for creating videos from text prompts in multiple languages.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
