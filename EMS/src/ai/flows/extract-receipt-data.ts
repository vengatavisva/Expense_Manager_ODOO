'use server';

/**
 * @fileOverview This file defines a Genkit flow for extracting data from receipts using OCR.
 *
 * The flow uses Google Vision API to perform OCR on the receipt image and extracts relevant
 * information such as amount, date, and merchant. This flow is designed to be used as a tool by
 * administrators to pre-fill expense reports and reduce manual data entry.
 *
 * - extractReceiptData - A function that handles the receipt data extraction process.
 * - ExtractReceiptDataInput - The input type for the extractReceiptData function.
 * - ExtractReceiptDataOutput - The return type for the extractReceiptData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractReceiptDataInputSchema = z.object({
  receiptDataUri: z
    .string()
    .describe(
      'A photo of a receipt, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' /* e: A photo of a receipt, as a data URI. */
    ),
});
export type ExtractReceiptDataInput = z.infer<typeof ExtractReceiptDataInputSchema>;

const ExtractReceiptDataOutputSchema = z.object({
  amount: z.string().describe('The amount on the receipt.'),
  date: z.string().describe('The date on the receipt.'),
  merchant: z.string().describe('The merchant on the receipt.'),
  category: z.string().describe('The category of the expense on the receipt.'),
});
export type ExtractReceiptDataOutput = z.infer<typeof ExtractReceiptDataOutputSchema>;

export async function extractReceiptData(input: ExtractReceiptDataInput): Promise<ExtractReceiptDataOutput> {
  return extractReceiptDataFlow(input);
}

const extractReceiptDataPrompt = ai.definePrompt({
  name: 'extractReceiptDataPrompt',
  input: {schema: ExtractReceiptDataInputSchema},
  output: {schema: ExtractReceiptDataOutputSchema},
  prompt: `You are an expert financial assistant specializing in extracting data from receipts.

  You will use OCR to read the receipt and extract the amount, date, merchant, and category.

  Return the data in JSON format.

  Receipt: {{media url=receiptDataUri}}`,
});

const extractReceiptDataFlow = ai.defineFlow(
  {
    name: 'extractReceiptDataFlow',
    inputSchema: ExtractReceiptDataInputSchema,
    outputSchema: ExtractReceiptDataOutputSchema,
  },
  async input => {
    const {output} = await extractReceiptDataPrompt(input);
    return output!;
  }
);
