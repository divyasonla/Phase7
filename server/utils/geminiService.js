import axios from 'axios';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.warn('GEMINI_API_KEY not set - Gemini calls will fail without it');
}

// Basic wrapper for calling a Gemini-like generative API.
export const generate = async ({ prompt, purpose = 'general', language = 'en' }) => {
  try {
    const endpoint = 'https://generativelanguage.googleapis.com/v1beta2/models/gemini:generate';
    const headers = {
      Authorization: `Bearer ${GEMINI_API_KEY}`,
      'Content-Type': 'application/json'
    };
    const body = {
      prompt: { text: prompt },
      // Include metadata to control the generation
      temperature: 0.2,
      maxOutputTokens: 800
    };
    const resp = await axios.post(endpoint, body, { headers, timeout: 20000 });
    // Attempt to extract main text
    const output = resp.data?.candidates?.map(c => c.output)?.join('\n') || resp.data?.output || resp.data?.candidates?.[0]?.content || resp.data;
    return { success: true, data: output, raw: resp.data };
  } catch (err) {
    return { success: false, error: err.message, details: err.response?.data || null };
  }
};
