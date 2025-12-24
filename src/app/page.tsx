import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, School, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { schoolConfig } from '@/lib/config';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-child-1');
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-classroom');

  const howItWorksSteps = [
    {
      icon: <Heart className="h-10 w-10 text-primary" />,
      title: 'Choisissez votre soutien',
      description: 'Sélectionnez un niveau de parrainage qui correspond à votre engagement, mensuel ou annuel.',
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: 'Nous trouvons un enfant',
      description: 'Notre système attribue votre don à un enfant éligible qui a besoin de votre aide pour aller à l\'école.',
    },
    {
      icon: <School className="h-10 w-10 text-primary" />,
      title: 'Vous changez une vie',
      description: 'Suivez l\'impact de votre geste et recevez des nouvelles de l\'enfant que vous aidez.',
    },
  ];

  const sponsorshipLevels = [
    {
      level: '100%',
      title: 'Parrainage Complet',
      description: 'Couvrez l\'intégralité des frais de scolarité annuels d\'un enfant.',
      price: '250€/an',
    },
    {
      level: '50%',
      title: 'Demi-Parrainage',
      description: 'Financez la moitié des frais scolaires, un soutien crucial.',
      price: '125€/an',
    },
    {
      level: '25%',
      title: 'Contribution',
      description: 'Participez au fonds de parrainage avec une contribution trimestrielle.',
      price: '65€/an',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex h-[70vh] min-h-[500px] w-full items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10" />
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="relative z-20 flex flex-col items-center gap-6 p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl leading-tight drop-shadow-lg">
            Illuminez l'avenir d'un enfant.
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-neutral-200 drop-shadow-md">
            Votre don offre plus qu'une simple éducation. Il offre un espoir, une chance et un
            chemin vers un avenir meilleur.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/sponsor">Parrainer un enfant</Link>
          </Button>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl text-primary">Comment ça marche ?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              En trois étapes simples, vous pouvez faire une différence durable.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorksSteps.map((step) => (
              <Card key={step.title} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="flex flex-col items-center">
                  {step.icon}
                  <CardTitle className="mt-4 font-headline text-2xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden shadow-2xl">
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={600}
                  height={400}
                  className="object-cover w-full h-full"
                  data-ai-hint={aboutImage.imageHint}
                />
              )}
            </div>
            <div>
              <h2 className="font-headline text-3xl md:text-4xl text-primary">
                Notre mission, nos valeurs
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                {schoolConfig.about.summary}
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                {schoolConfig.about.values.map((value, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Heart className="h-6 w-6 text-accent mt-1 shrink-0" />
                    <div>
                      <h3 className="font-bold text-lg">{value.title}</h3>
                      <p className="text-muted-foreground text-sm">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsorship Levels Section */}
       <section id="sponsorship-levels" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl text-primary">Choisissez votre impact</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Chaque contribution, grande ou petite, construit un avenir.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sponsorshipLevels.map((level) => (
              <Card key={level.level} className="flex flex-col text-center shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <CardHeader className="bg-primary/5">
                  <div className="mx-auto">
                    <div className="flex items-center justify-center h-24 w-24 rounded-full bg-accent/10 border-4 border-accent/20">
                      <span className="font-headline text-3xl text-accent">{level.level}</span>
                    </div>
                  </div>
                  <CardTitle className="font-headline text-2xl pt-4">{level.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between pt-6">
                  <p className="text-muted-foreground">{level.description}</p>
                  <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90 w-full">
                    <Link href="/sponsor">Commencer</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl">
            Prêt à faire une différence ?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-lg text-primary-foreground/80">
            Rejoignez notre communauté de parrains et marraines aujourd'hui. Un petit geste peut
            transformer une vie pour toujours.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/sponsor">Je parraine un enfant</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
