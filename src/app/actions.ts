
'use server';

import { generateDynamicFirewallColors, type DynamicFirewallColorsInput } from '@/ai/flows/dynamic-firewall-animation';

export async function getDynamicColors(input: DynamicFirewallColorsInput) {
  try {
    const result = await generateDynamicFirewallColors(input);
    return result;
  } catch (error) {
    console.error('Error in getDynamicColors server action:', error);
    // Return a simple deterministic change as a fallback
    return {
      newHue: (input.currentHue + 5) % 360,
      newBrightness: input.currentBrightness,
      newSaturation: input.currentSaturation,
    };
  }
}
