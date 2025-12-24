import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { schoolConfig } from '@/lib/config';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-classroom');

  const stats = [
    { value: '10+', label: 'Ans d\'expérience' },
    { value: '500+', label: 'Élèves diplômés' },
    { value: '98%', label: 'Taux de réussite' },
    { value: '150', label: 'Enfants parrainés' },
  ];

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl md:text-5xl text-primary">
            Au cœur de l'éducation à Thiès
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            {schoolConfig.about.summary}
          </p>
        </div>

        {aboutImage && (
          <div className="my-12 rounded-lg overflow-hidden shadow-xl aspect-video max-w-4xl mx-auto">
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              width={1200}
              height={675}
              className="object-cover w-full h-full"
              data-ai-hint={aboutImage.imageHint}
            />
          </div>
        )}

        <div className="text-center my-16 md:my-24">
            <h2 className="font-headline text-3xl md:text-4xl text-primary">Notre Impact en Chiffres</h2>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map(stat => (
                    <div key={stat.label} className="bg-secondary p-6 rounded-lg shadow-md text-center">
                        <p className="text-4xl font-bold text-accent">{stat.value}</p>
                        <p className="mt-2 text-sm font-medium text-muted-foreground">{stat.label}</p>
                    </div>
                ))}
            </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl text-primary text-center">
            Nos valeurs fondatrices
          </h2>
          <p className="mt-4 text-center text-muted-foreground">
            Chaque jour, nous nous efforçons d'incarner ces principes qui guident notre mission éducative.
          </p>
          <div className="mt-10 space-y-8">
            {schoolConfig.about.values.map((value, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle className="h-8 w-8 text-accent" />
                </div>
                <div>
                  <h3 className="font-headline text-xl font-semibold">{value.title}</h3>
                  <p className="mt-1 text-muted-foreground">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 md:mt-24 text-center p-8 bg-primary/5 rounded-lg">
            <h2 className="font-headline text-3xl text-primary">Rejoignez notre mission</h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                Votre soutien est essentiel pour nous permettre de continuer à offrir une éducation de qualité et un avenir prometteur à nos élèves.
            </p>
            <Button asChild size="lg" className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/sponsor">Faire un don</Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
