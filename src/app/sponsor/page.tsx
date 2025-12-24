import { SponsorshipForm } from '@/components/sponsorship-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getSchoolFee } from '@/lib/lms';
import { CheckCircle } from 'lucide-react';

export default async function SponsorPage() {
  const schoolFee = await getSchoolFee();

  const features = [
    'Attribution automatique à un enfant dans le besoin.',
    'Certificat de parrainage généré instantanément.',
    'Mises à jour régulières sur les progrès de l\'enfant.',
    'Paiement sécurisé via PayTech.',
    'Impact direct et mesurable sur une vie.'
  ];

  return (
    <div className="bg-secondary">
        <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="lg:sticky top-24">
                    <h1 className="font-headline text-4xl md:text-5xl text-primary">
                        Devenez un Parrain
                    </h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Votre engagement est un investissement dans l'avenir. Choisissez le plan qui vous convient et rejoignez une communauté qui change des vies, un enfant à la fois.
                    </p>
                    <div className="mt-8 space-y-4">
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-accent" />
                                <span className="text-muted-foreground">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <Card className="shadow-2xl">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Finalisez votre parrainage</CardTitle>
                        <CardDescription>
                            Sélectionnez votre niveau de soutien et la fréquence de paiement.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <SponsorshipForm baseAnnualFee={schoolFee} />
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
