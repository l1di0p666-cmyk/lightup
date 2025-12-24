'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const FormSchema = z.object({
  level: z.enum(['100', '50', '25'], {
    required_error: 'Vous devez sélectionner un niveau.',
  }),
  frequency: z.enum(['annuel', 'mensuel'], {
    required_error: 'Vous devez sélectionner une fréquence.',
  }),
});

type SponsorshipFormProps = {
  baseAnnualFee: number;
};

export function SponsorshipForm({ baseAnnualFee }: SponsorshipFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      level: '50',
      frequency: 'annuel',
    },
  });

  const { level, frequency } = form.watch();

  const calculatedAmount = useMemo(() => {
    const percentage = Number(level) / 100;
    const annualAmount = baseAnnualFee * percentage;
    return frequency === 'annuel' ? annualAmount : annualAmount / 12;
  }, [level, frequency, baseAnnualFee]);

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsSubmitting(true);
    
    // Simulate API call and payment processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Sponsorship data:', { ...data, amount: calculatedAmount });
    
    toast({
      title: 'Paiement réussi !',
      description: 'Votre parrainage a été validé avec succès.',
    });
    
    // Redirect to thank you page with sponsorship details
    const params = new URLSearchParams({
        level: data.level,
        frequency: data.frequency,
        amount: calculatedAmount.toFixed(2),
    });
    router.push(`/thank-you?${params.toString()}`);
  }

  const levels = [
    { value: '100', label: 'Parrainage Complet (100%)', description: `Soutien intégral pour un élève.` },
    { value: '50', label: 'Demi-Parrainage (50%)', description: 'Contribution majeure à la scolarité.' },
    { value: '25', label: 'Contribution (25%)', description: 'Un geste important pour l\'éducation.' },
  ];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="frequency"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel className="font-bold text-base">Fréquence de paiement</FormLabel>
              <FormControl>
                <Tabs
                  value={field.value}
                  onValueChange={field.onChange}
                  className="w-full"
                >
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="annuel">Annuel</TabsTrigger>
                    <TabsTrigger value="mensuel">Mensuel</TabsTrigger>
                  </TabsList>
                </Tabs>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="level"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel className="font-bold text-base">Niveau de parrainage</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col space-y-2"
                >
                  {levels.map((item) => (
                    <FormItem key={item.value}>
                       <Card className={`p-4 cursor-pointer transition-all ${field.value === item.value ? 'border-primary ring-2 ring-primary' : 'hover:border-primary/50'}`}>
                           <FormControl>
                                <RadioGroupItem value={item.value} className="sr-only" />
                            </FormControl>
                            <FormLabel className="font-normal flex justify-between items-center cursor-pointer">
                                <div>
                                    <p className="font-semibold">{item.label}</p>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                            </FormLabel>
                       </Card>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Card className="bg-primary/5 border-primary/10 text-center">
            <CardContent className="p-6">
                <p className="text-sm font-medium text-muted-foreground">VOTRE CONTRIBUTION</p>
                <p className="text-4xl font-bold text-primary mt-2">
                    {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(calculatedAmount)}
                </p>
                <p className="text-sm text-muted-foreground">par {frequency === 'annuel' ? 'an' : 'mois'}</p>
            </CardContent>
        </Card>

        <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <ArrowRight className="mr-2 h-4 w-4" />
          )}
          {isSubmitting ? 'Traitement en cours...' : 'Procéder au paiement via PayTech'}
        </Button>
      </form>
    </Form>
  );
}
