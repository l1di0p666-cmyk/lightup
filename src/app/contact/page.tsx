import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { schoolConfig } from '@/lib/config';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ContactPage() {
  const contactImage = PlaceHolderImages.find((img) => img.id === 'contact-school');

  const contactDetails = [
    {
      icon: <MapPin className="h-8 w-8 text-primary" />,
      title: 'Notre Adresse',
      value: schoolConfig.contact.address,
    },
    {
      icon: <Phone className="h-8 w-8 text-primary" />,
      title: 'Téléphone',
      value: schoolConfig.contact.phone,
    },
    {
      icon: <Mail className="h-8 w-8 text-primary" />,
      title: 'Email',
      value: schoolConfig.contact.email,
      isLink: true,
    },
  ];

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl md:text-5xl text-primary">
            Contact & Transparence
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Nous sommes toujours disponibles pour répondre à vos questions. Votre confiance est notre priorité.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-3xl text-primary mb-6">Nos Coordonnées</h2>
            <div className="space-y-6">
              {contactDetails.map((detail) => (
                <div key={detail.title} className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">{detail.icon}</div>
                  <div>
                    <h3 className="font-bold text-lg">{detail.title}</h3>
                    {detail.isLink ? (
                      <a
                        href={`mailto:${detail.value}`}
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-muted-foreground">{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl">
            {contactImage && (
              <Image
                src={contactImage.imageUrl}
                alt={contactImage.description}
                width={600}
                height={400}
                className="object-cover w-full h-full"
                data-ai-hint={contactImage.imageHint}
              />
            )}
          </div>
        </div>
        
        <Card className="mt-24 bg-primary/5 border-primary/10">
            <CardHeader>
                <CardTitle className="font-headline text-2xl text-center text-primary">Notre Engagement pour la Transparence</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground max-w-3xl mx-auto">
                    Chez LightUp Education, nous croyons en une transparence totale. Chaque don est suivi et son impact est documenté. Nous publions un rapport annuel d'activité et financier accessible à tous nos parrains. Votre contribution est gérée avec le plus grand soin et la plus grande responsabilité pour assurer qu'elle bénéficie directement aux enfants que nous soutenons.
                </p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
