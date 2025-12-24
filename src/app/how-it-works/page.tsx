import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Gift, Smile, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function HowItWorksPage() {
  const steps = [
    {
      number: 1,
      title: 'Choisissez votre niveau de parrainage',
      description: 'Vous pouvez choisir de parrainer un enfant à 100%, 50% ou 25% des frais de scolarité. Chaque don, qu\'il soit annuel ou mensuel, a un impact direct et significatif.',
      icon: <Gift className="h-10 w-10 text-primary" />,
    },
    {
      number: 2,
      title: 'Attribution automatique et équitable',
      description: 'Pour garantir l\'équité, notre système, connecté à notre base de données d\'élèves (LMS), attribue automatiquement votre parrainage à un enfant éligible en fonction des besoins les plus urgents.',
      icon: <ArrowRight className="h-10 w-10 text-primary" />,
    },
    {
      number: 3,
      title: 'Découvrez votre filleul(e)',
      description: 'Une fois votre parrainage validé, vous recevrez les informations sur l\'enfant que vous soutenez : son prénom, son âge et un aperçu de sa situation. Vous devenez un acteur clé de son parcours éducatif.',
      icon: <Smile className="h-10 w-10 text-primary" />,
    },
    {
      number: 4,
      title: 'Suivez l\'impact de votre don',
      description: 'Vous recevrez des mises à jour régulières sur les progrès de l\'enfant. Votre soutien se traduit par des résultats concrets : amélioration des notes, participation en classe et épanouissement personnel.',
      icon: <TrendingUp className="h-10 w-10 text-primary" />,
    },
  ];

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl md:text-5xl text-primary">
            Un chemin simple vers un grand impact
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Découvrez comment votre décision de parrainer se transforme en une opportunité
            concrète pour un enfant.
          </p>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="relative">
            {/* Dotted line for desktop */}
            <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-px bg-border border-l-2 border-dashed"></div>

            <div className="space-y-16">
              {steps.map((step, index) => (
                <div key={step.number} className="md:grid md:grid-cols-2 md:gap-8 items-center">
                  <div className={`flex justify-center md:justify-start ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                    <div className="relative">
                      <div className="absolute -inset-2 bg-accent/10 rounded-full blur-xl"></div>
                      <div className="relative bg-secondary p-6 rounded-full shadow-lg">
                        {step.icon}
                      </div>
                    </div>
                  </div>
                  <div className={`${index % 2 === 1 ? 'md:text-right' : ''}`}>
                    <p className="text-sm font-bold text-accent">ÉTAPE {step.number}</p>
                    <h2 className="font-headline text-3xl mt-2">{step.title}</h2>
                    <p className="mt-4 text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Card className="mt-24 text-center bg-primary text-primary-foreground p-8 md:p-12">
            <CardHeader>
                <CardTitle className="font-headline text-4xl">Prêt à changer une vie ?</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="mt-2 max-w-2xl mx-auto text-primary-foreground/80">
                Maintenant que vous savez comment fonctionne le parrainage, il ne vous reste plus qu'à faire le premier pas.
                </p>
                <Button asChild size="lg" variant="secondary" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link href="/sponsor">Parrainer un enfant maintenant</Link>
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
