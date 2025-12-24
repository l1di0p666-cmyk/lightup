import Link from 'next/link';
import { schoolConfig } from '@/lib/config';
import Logo from '../icons/logo';

export default function Footer() {
  const navLinks = [
    { href: '/about', label: 'À propos' },
    { href: '/how-it-works', label: 'Comment ça marche' },
    { href: '/contact', label: 'Contact' },
    { href: '/sponsor', label: 'Parrainer' },
  ];

  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Logo className="h-10 w-auto" />
            </Link>
            <p className="text-sm text-muted-foreground">{schoolConfig.about.summary.substring(0, 100)}...</p>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold">Navigation</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold">Contact</h3>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>{schoolConfig.contact.address}</p>
              <p>{schoolConfig.contact.phone}</p>
              <p>
                <a href={`mailto:${schoolConfig.contact.email}`} className="hover:text-primary transition-colors">
                  {schoolConfig.contact.email}
                </a>
              </p>
            </div>
          </div>
          <div>
             <h3 className="font-headline text-lg font-semibold">Transparence</h3>
             <p className="mt-4 text-sm text-muted-foreground">Nous nous engageons à une gestion transparente de tous les dons.</p>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {schoolConfig.name}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
