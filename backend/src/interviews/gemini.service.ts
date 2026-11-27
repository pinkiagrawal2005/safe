import 'dotenv/config';
import {
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';

@Injectable()
export class GeminiService {
  private readonly ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is missing in .env');
    }

    this.ai = new GoogleGenAI({ apiKey });
  }

  
async generateQuestions(prompt: string): Promise<string> {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await this.ai.models.generateContent({
        model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.8,
        },
      });

      if (!response.text) {
        throw new Error('Gemini returned an empty response');
      }

      return response.text;
    } catch (error) {
      const status = (error as { status?: number }).status;

      console.error(`Gemini attempt ${attempt} failed:`, error);

      if ((status === 503 || status === 429) && attempt < 3) {
        await new Promise(resolve =>
          setTimeout(resolve, attempt * 2000),
        );
        continue;
      }

      throw new InternalServerErrorException(
        'Unable to generate questions right now',
      );
    }
  }

  throw new InternalServerErrorException(
    'Unable to generate questions right now',
  );
}

async evaluateAnswer(prompt: string): Promise<string> {
  try {
    const response = await this.ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.3,
      },
    });

    if (!response.text) {
      throw new Error('Gemini returned an empty evaluation');
    }

    return response.text;
  } catch (error) {
    console.error('Gemini evaluation failed:', error);

    throw new InternalServerErrorException(
      'Unable to evaluate answer right now',
    );
  }
}

}