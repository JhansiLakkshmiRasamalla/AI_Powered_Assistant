import "./globals.css";

export const metadata = {
  title: "UCM FAQ Assistant",
  description: "AI-powered FAQ assistant for UCM students.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
