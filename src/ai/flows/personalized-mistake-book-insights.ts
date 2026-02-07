'use server';
/**
 * @fileOverview Provides personalized insights and recommendations for questions in the Mistake Book using AI.
 *
 * - getPersonalizedInsights - A function that retrieves personalized insights for mistake book questions.
 * - PersonalizedInsightsInput - The input type for the getPersonalizedInsights function.
 * - PersonalizedInsightsOutput - The return type for the getPersonalizedInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedInsightsInputSchema = z.object({
  questionText: z.string().describe('The text content of the question from the Mistake Book.'),
  user দুর্বলTopics: z.array(z.string()).describe('List of topics where the user has demonstrated weakness.'),
});
export type PersonalizedInsightsInput = z.infer<typeof PersonalizedInsightsInputSchema>;

const PersonalizedInsightsOutputSchema = z.object({
  insightSummary: z.string().describe('A summary of the insights gained from the question.'),
  recommendedResources: z.array(z.string()).describe('A list of recommended learning resources (e.g., YouTube video titles) to address the weak areas.'),
});
export type PersonalizedInsightsOutput = z.infer<typeof PersonalizedInsightsOutputSchema>;

export async function getPersonalizedInsights(input: PersonalizedInsightsInput): Promise<PersonalizedInsightsOutput> {
  return personalizedMistakeBookInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedMistakeBookInsightsPrompt',
  input: {schema: PersonalizedInsightsInputSchema},
  output: {schema: PersonalizedInsightsOutputSchema},
  prompt: `You are an AI-powered learning assistant specializing in providing personalized insights for students based on their mistake book questions and identified দুর্বল topics.

  Given a question from the user's mistake book and a list of topics where the user has demonstrated weakness, provide:

  1.  A concise insight summary that explains the core concepts required to solve the question, tailored to address the user's specific দুর্বল areas.
  2.  A list of 2-3 recommended learning resources (YouTube video titles or other relevant resources) that can help the user improve their understanding of the related topics.

  Question: {{{questionText}}}
  User দুর্বল Topics: {{#each user দুর্বলTopics}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Insight Summary:  Focus on the weaknesses of the student, be as specific as possible.
  Recommended Resources:  These should align with the identified দুর্বল topics. They are video titles, so don't mention the URL.
  `,
});

const personalizedMistakeBookInsightsFlow = ai.defineFlow(
  {
    name: 'personalizedMistakeBookInsightsFlow',
    inputSchema: PersonalizedInsightsInputSchema,
    outputSchema: PersonalizedInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
