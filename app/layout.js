import { Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import DockNav from "@/components/DockNav";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import PortfolioIntro from "@/components/intro/PortfolioIntro";
import Background3D from "@/components/three/Background3D";
import ClickSpark from "@/components/reactbits/ClickSpark";
import { siteConfig } from "@/data/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans-main",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.intro,
  keywords: [
    "Utsav Savaliya",
    "Full Stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "Node.js",
    "Django",
    "PostgreSQL",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.name} Portfolio`,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.intro,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.intro,
  },
};

const introInitScript = `
(function() {
  document.documentElement.setAttribute('data-theme', 'dark');
  document.documentElement.style.colorScheme = 'dark';
  try {
    var navEntries = window.performance && window.performance.getEntriesByType
      ? window.performance.getEntriesByType('navigation')
      : [];
    var isReload = navEntries.length > 0 && navEntries[0].type === 'reload';
    if (isReload && window.location.pathname !== '/') {
      document.documentElement.setAttribute('data-intro-active', '1');
      window.location.replace('/');
    } else if (window.location.pathname === '/') {
      document.documentElement.setAttribute('data-intro-active', '1');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introInitScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-bg text-text font-sans"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-on-accent"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <ClickSpark sparkRadius={22} sparkCount={8} duration={420}>
            <div
              aria-hidden="true"
              className="bg-noise-overlay pointer-events-none fixed inset-0 z-[75]"
            />
            <Background3D />
            <PortfolioIntro />
            <Preloader />
            <ScrollToTop />
            <CustomCursor />
            <div id="site-shell" className="flex min-h-full w-full max-w-full flex-col overflow-x-clip pb-28">
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            {/* Dock lives outside #site-shell so it is never covered by page content (e.g. 3D labels) */}
            <DockNav />
          </ClickSpark>
        </MotionProvider>
      </body>
    </html>
  );
}
