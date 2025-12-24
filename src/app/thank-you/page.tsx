import { Suspense } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle, Download, Home } from 'lucide-react';
import { SponsorshipCertificate } from '@/components/sponsorship-certificate';
import { ThankYouNoteGenerator } from '@/components/thank-you-note-generator';

function ThankYouContent() {
  return (
    <>
      <div className="flex flex-col items-center text-center">
        <CheckCircle className="h-16 w-16 text-green-500" />
        <h1 className="mt-6 font-headline text-4xl md:text-5xl text-primary">
          Merci du fond du cœur !
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Votre parrainage a été traité avec succès. Grâce à vous, un enfant a désormais une
          chance de construire un avenir meilleur. Vous recevrez bientôt un email avec les
          détails de votre filleul(e).
        </p>
      </div>

      <div className="mt-12 w-full max-w-4xl">
        <h2 className="font-headline text-2xl text-center mb-4">Votre Certificat de Parrainage</h2>
        <Suspense fallback={<Card className="w-full h-96 animate-pulse" />}>
          <SponsorshipCertificate />
        </Suspense>
        <div className="mt-4 text-center">
            <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Télécharger le certificat
            </Button>
        </div>
      </div>
      
      <div className="mt-16 w-full max-w-4xl">
         <Card className="bg-secondary">
             <CardHeader>
                <CardTitle className="font-headline text-2xl text-center">Génération de messages personnalisés</CardTitle>
                <CardDescription className="text-center max-w-2xl mx-auto">
                    Notre personnel utilise un outil d'IA pour créer des messages de remerciement et des mises à jour sincères pour nos parrains. Découvrez son fonctionnement ci-dessous !
                </CardDescription>
             </CardHeader>
             <CardContent>
                <ThankYouNoteGenerator />
             </CardContent>
         </Card>
      </div>

      <div className="mt-16 text-center">
        <Button asChild size="lg">
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Retour à l'accueil
          </Link>
        </Button>
      </div>
    </>
  );
}

export default function ThankYouPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto flex flex-col items-center px-4 py-16 md:py-24">
        <Suspense fallback={<p>Chargement des détails...</p>}>
          <ThankYouContent />
        </Suspense>
      </div>
    </div>
  );
}
