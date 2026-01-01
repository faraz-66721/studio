'use server';
/**
 * @fileOverview A Genkit flow that dynamically adjusts the colors of a firewall animation effect.
 *
 * - generateDynamicFirewallColors - A function that generates the colors for the dynamic firewall animation.
 * - DynamicFirewallColorsInput - The input type for the generateDynamicFirewallColors function.
 * - DynamicFirewallColorsOutput - The return type for the generateDynamicFirewallColors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DynamicFirewallColorsInputSchema = z.object({
  currentHue: z.number().describe('The current hue value of the firewall animation.'),
  currentBrightness: z.number().describe('The current brightness value of the firewall animation.'),
  currentSaturation: z.number().describe('The current saturation value of the firewall animation.'),
});
export type DynamicFirewallColorsInput = z.infer<typeof DynamicFirewallColorsInputSchema>;

const DynamicFirewallColorsOutputSchema = z.object({
  newHue: z.number().describe('The new hue value for the firewall animation.'),
  newBrightness: z.number().describe('The new brightness value for the firewall animation.'),
  newSaturation: z.number().describe('The new saturation value for the firewall animation.'),
});
export type DynamicFirewallColorsOutput = z.infer<typeof DynamicFirewallColorsOutputSchema>;

export async function generateDynamicFirewallColors(
  input: DynamicFirewallColorsInput
): Promise<DynamicFirewallColorsOutput> {
  return dynamicFirewallColorsFlow(input);
}

const dynamicFirewallColorsPrompt = ai.definePrompt({
  name: 'dynamicFirewallColorsPrompt',
  input: {schema: DynamicFirewallColorsInputSchema},
  output: {schema: DynamicFirewallColorsOutputSchema},
  prompt: `You are controlling the color dynamics of a firewall animation.

  The current color properties are:
  - Hue: {{{currentHue}}}
  - Brightness: {{{currentBrightness}}}
  - Saturation: {{{currentSaturation}}}

  Determine new values for hue, brightness, and saturation to make the animation more visually appealing and dynamic.
  Consider subtle shifts to create a magical and responsive feel. Do not change the value drastically.
  Return the new values.
  `,
});

const dynamicFirewallColorsFlow = ai.defineFlow(
  {
    name: 'dynamicFirewallColorsFlow',
    inputSchema: DynamicFirewallColorsInputSchema,
    outputSchema: DynamicFirewallColorsOutputSchema,
  },
  async input => {
    const {output} = await dynamicFirewallColorsPrompt(input);
    return output!;
  }
);
