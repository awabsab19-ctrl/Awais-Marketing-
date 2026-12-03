import type { Metadata } from 'next';
import { Montserrat, Poppins, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteTitle = 'Muhammad Awais Awan | Digital Marketing Specialist';
const siteDescription =
  'Hire Muhammad Awais Awan for social media marketing, Pinterest SEO, affiliate growth, Canva design, and high-converting content.';

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: [
    'Muhammad Awais Awan',
    'Digital Marketing Specialist',
    'Social Media Marketer',
    'Pinterest Marketing',
    'Pinterest SEO',
    'Affiliate Marketing',
    'Canva Designing',
    'Content Creator',
    'One Skill Academy',
  ],
  authors: [{ name: 'Muhammad Awais Awan' }],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    siteName: 'Muhammad Awais Awan Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Muhammad Awais Awan',
    jobTitle: 'Digital Marketing Specialist',
    description:
      'Digital Marketing Specialist, Social Media Marketer, Pinterest SEO Strategist, Affiliate Marketer, Canva Designer, and Content Creator.',
    email: 'mailto:444awaisawan@gmail.com',
    telephone: '+92-307-4341885',
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'One Skill Academy',
    },
    knowsAbout: [
      'Digital Marketing',
      'Social Media Marketing',
      'Pinterest Marketing',
      'Pinterest SEO',
      'Affiliate Marketing',
      'Canva Designing',
      'Content Writing',
    ],
  };

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${poppins.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#05070B] text-slate-100 antialiased selection:bg-blue-600/35 selection:text-blue-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
