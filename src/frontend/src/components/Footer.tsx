import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'preethi-portfolio';

  return (
    <footer className="bg-footer-bg border-t border-footer-border py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-footer-text text-center md:text-left">
            © {currentYear} Preethi S. All rights reserved.
          </p>
          
          <p className="text-footer-text flex items-center gap-2">
            Built with{' '}
            <Heart className="h-4 w-4 text-footer-heart fill-current animate-pulse" />
            {' '}using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:text-accent-1 transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
