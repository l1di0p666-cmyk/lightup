'use client';

import { useSearchParams } from 'next/navigation';
import { schoolConfig } from '@/lib/config';
import { Card, CardContent } from '@/components/ui/card';
import Logo from './icons/logo';
import { Medal } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function SponsorshipCertificate() {
  const searchParams = useSearchParams();
  const level = searchParams.get('level') || 'N/A';
  const frequency = searchParams.get('frequency') || 'N/A';
  const amount = searchParams.get('amount') || '0';
  const certificateBg = PlaceHolderImages.find(img => img.id === 'certificate-background');


  const sponsorshipTitle = () => {
    switch (level) {
      case '100': return 'Parrainage Complet';
      case '50': return 'Demi-Parrainage';
      case '25': return 'Contribution au Parrainage';
      default: return 'Parrainage';
    }
  };

  return (
    <Card className="shadow-2xl overflow-hidden relative">
      {certificateBg && (
        <Image
            src={certificateBg.imageUrl}
            alt={certificateBg.description}
            data-ai-hint={certificateBg.imageHint}
            fill
            className="object-cover opacity-5"
        />
      )}
      <CardContent className="relative p-8 md:p-12">
        <div className="flex flex-col items-center text-center">
          <Logo className="h-12 w-auto text-primary" />
          <h1 className="font-headline text-3xl md:text-4xl mt-6">
            Certificat de Parrainage
          </h1>
          <p className="mt-4 text-muted-foreground">
            En reconnaissance de votre généreux soutien à l'éducation.
          </p>

          <div className="my-8">
            <Medal className="h-24 w-24 text-accent drop-shadow-lg" />
          </div>

          <p className="text-lg">Ce certificat est fièrement présenté à</p>
          <p className="font-headline text-2xl md:text-3xl text-primary mt-2">
            Notre Généreux Donateur
          </p>
          <p className="mt-4 max-w-lg text-muted-foreground">
            Pour votre contribution exceptionnelle sous la forme d'un{' '}
            <span className="font-bold text-foreground">{sponsorshipTitle()}</span>,
            assurant un soutien de{' '}
            <span className="font-bold text-foreground">
                {new Intl.NumberFormat('fr-SN', { style: 'currency', currency: 'XOF', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(parseFloat(amount))}
            </span>
            {frequency === 'mensuel' ? ' par mois' : ''}.
          </p>

          <div className="mt-10 border-t w-full pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
             <div>
                <p className="font-semibold">Date d'émission</p>
                <p>{new Date().toLocaleDateString('fr-FR')}</p>
             </div>
             <div className="mt-4 md:mt-0">
                <p className="font-semibold">{schoolConfig.name}</p>
                <p>{schoolConfig.contact.address}</p>
             </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
