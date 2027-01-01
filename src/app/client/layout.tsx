import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Portal | AGNAA Design Studio',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased">
      <main>{children}</main>
    </div>
  );
}
