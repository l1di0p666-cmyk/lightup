'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';
import { generatePersonalizedThankYouNote } from '@/ai/flows/personalized-thank-you-notes';

const NoteSchema = z.object({
  sponsorName: z.string().min(2, 'Le nom du parrain est requis.'),
  childName: z.string().min(2, 'Le nom de l\'enfant est requis.'),
  donationAmount: z.coerce.number().min(1, 'Le montant du don est requis.'),
  updateDetails: z.string().optional(),
});

export function ThankYouNoteGenerator() {
  const [generatedNote, setGeneratedNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof NoteSchema>>({
    resolver: zodResolver(NoteSchema),
    defaultValues: {
      sponsorName: 'M. Dupont',
      childName: 'Aïssatou',
      donationAmount: 30000,
      updateDetails: 'Aïssatou a montré de grands progrès en mathématiques ce trimestre.',
    },
  });

  async function onSubmit(values: z.infer<typeof NoteSchema>) {
    setIsLoading(true);
    setGeneratedNote('');
    try {
      const result = await generatePersonalizedThankYouNote({
        ...values,
        schoolName: 'École Les Petits Génies',
      });
      setGeneratedNote(result.thankYouNote);
    } catch (error) {
      console.error('Error generating thank you note:', error);
      setGeneratedNote('Une erreur est survenue lors de la génération du message. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="sponsorName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom du parrain</FormLabel>
                <FormControl>
                  <Input placeholder="Ex: M. Dupont" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="childName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom de l'enfant</FormLabel>
                <FormControl>
                  <Input placeholder="Ex: Aïssatou" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="donationAmount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Montant du don (XOF)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="30000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="updateDetails"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Détails sur l'enfant (optionnel)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Ex: Progrès en classe, activités..."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            {isLoading ? 'Génération...' : 'Générer le message'}
          </Button>
        </form>
      </Form>
      <div>
        <FormLabel>Message généré</FormLabel>
        <Card className="mt-2 min-h-[300px] bg-background">
          <CardContent className="p-4">
            {isLoading ? (
                <div className="flex items-center justify-center h-full">
                    <p className="text-muted-foreground animate-pulse">L'IA rédige le message...</p>
                </div>
            ) : generatedNote ? (
              <p className="text-sm whitespace-pre-wrap">{generatedNote}</p>
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground">Le message de remerciement apparaîtra ici.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
