'use server';

/**
 * @fileOverview Generates personalized thank you notes and updates for sponsors.
 *
 * - generatePersonalizedThankYouNote - A function that generates a personalized thank you note.
 * - PersonalizedThankYouNoteInput - The input type for the generatePersonalizedThankYouNote function.
 * - PersonalizedThankYouNoteOutput - The return type for the generatePersonalizedThankYouNote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedThankYouNoteInputSchema = z.object({
  sponsorName: z.string().describe('The name of the sponsor.'),
  childName: z.string().describe('The name of the sponsored child.'),
  schoolName: z.string().describe('The name of the school.'),
  donationAmount: z.number().describe('The amount of the donation.'),
  updateDetails: z.string().optional().describe('Optional details about the childs progress.'),
});

export type PersonalizedThankYouNoteInput = z.infer<typeof PersonalizedThankYouNoteInputSchema>;

const PersonalizedThankYouNoteOutputSchema = z.object({
  thankYouNote: z.string().describe('The personalized thank you note.'),
});

export type PersonalizedThankYouNoteOutput = z.infer<typeof PersonalizedThankYouNoteOutputSchema>;

export async function generatePersonalizedThankYouNote(
  input: PersonalizedThankYouNoteInput
): Promise<PersonalizedThankYouNoteOutput> {
  return personalizedThankYouNoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedThankYouNotePrompt',
  input: {schema: PersonalizedThankYouNoteInputSchema},
  output: {schema: PersonalizedThankYouNoteOutputSchema},
  prompt: `You are an AI assistant tasked with generating personalized thank you notes for sponsors of underprivileged children. 

  Given the following information, create a warm, heartfelt, and personalized thank you note:

  Sponsor Name: {{{sponsorName}}}
  Child Name: {{{childName}}}
  School Name: {{{schoolName}}}
  Donation Amount: {{{donationAmount}}}
  Update Details: {{{updateDetails}}}

  The note should express gratitude for the sponsors generous contribution and highlight the impact of their support on the childs education and well-being. Keep the note concise and impactful. Focus on positive reinforcement and how the sponsors help create a brighter future.
  `,
});

const personalizedThankYouNoteFlow = ai.defineFlow(
  {
    name: 'personalizedThankYouNoteFlow',
    inputSchema: PersonalizedThankYouNoteInputSchema,
    outputSchema: PersonalizedThankYouNoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
