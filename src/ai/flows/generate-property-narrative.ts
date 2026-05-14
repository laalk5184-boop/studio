'use server';
/**
 * @fileOverview A Genkit flow for generating professional property listing descriptions.
 *
 * - generatePropertyNarrative - A function that handles the property narrative generation process.
 * - GeneratePropertyNarrativeInput - The input type for the generatePropertyNarrative function.
 * - GeneratePropertyNarrativeOutput - The return type for the generatePropertyNarrative function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePropertyNarrativeInputSchema = z.object({
  bedrooms: z.number().int().min(1).describe('The number of bedrooms in the property.'),
  bathrooms: z.number().int().min(1).describe('The number of bathrooms in the property.'),
  areaSqFt: z.number().int().min(100).describe('The total area of the property in square feet.'),
  locationHighlights: z.array(z.string()).describe('Key highlights of the property location (e.g., "near schools", "city center").'),
  keyFeatures: z.array(z.string()).describe('Key features of the property (e.g., "modern kitchen", "spacious garden", "security system").'),
  propertyType: z.string().optional().describe('Type of property (e.g., apartment, house, commercial).'),
  price: z.string().optional().describe('The price of the property, if known (e.g., "PKR 15,000,000").'),
});
export type GeneratePropertyNarrativeInput = z.infer<typeof GeneratePropertyNarrativeInputSchema>;

const GeneratePropertyNarrativeOutputSchema = z.object({
  listingDescription: z.string().describe('A compelling and professional property listing description.'),
  headline: z.string().describe('A catchy headline for the property listing.'),
});
export type GeneratePropertyNarrativeOutput = z.infer<typeof GeneratePropertyNarrativeOutputSchema>;

export async function generatePropertyNarrative(input: GeneratePropertyNarrativeInput): Promise<GeneratePropertyNarrativeOutput> {
  return generatePropertyNarrativeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'propertyNarrativePrompt',
  input: {schema: GeneratePropertyNarrativeInputSchema},
  output: {schema: GeneratePropertyNarrativeOutputSchema},
  prompt: `You are an expert real estate agent specializing in creating compelling, professional, and high-conversion property listing descriptions for STN Estate.

Generate a property listing description and a catchy headline based on the following details. Highlight the unique selling points and appeal to potential buyers.

Property Details:
- Property Type: {{{propertyType}}}
- Bedrooms: {{{bedrooms}}}
- Bathrooms: {{{bathrooms}}}
- Area: {{{areaSqFt}}} sq ft
- Price: {{{price}}}
- Location Highlights:
{{#each locationHighlights}}- {{{this}}}
{{/each}}
- Key Features:
{{#each keyFeatures}}- {{{this}}}
{{/each}}

Your description should be engaging, informative, and persuasive. Focus on creating a sense of desire and exclusivity. Ensure the tone is professional and appealing to high-value clients.

Example Output Structure:
{
  "headline": "Luxurious Urban Oasis: Your Dream Home Awaits!",
  "listingDescription": "Discover unparalleled elegance in this stunning property..."
}`,
});

const generatePropertyNarrativeFlow = ai.defineFlow(
  {
    name: 'generatePropertyNarrativeFlow',
    inputSchema: GeneratePropertyNarrativeInputSchema,
    outputSchema: GeneratePropertyNarrativeOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
