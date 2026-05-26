import OpenAI from 'openai';

export async function generateReply(comment, tone, apiKey) {
  const openai = new OpenAI({ apiKey });

  const prompt = `
    you are ghost-reply. your job is to ghostwrite a reply to a fan's comment on behalf of a content creator.
    
    the fan commented: "${comment}"
    
    the creator's specific tone profile is: "${tone}"
    
    RULES:
    1. write ONLY the reply text. no introductory fluff. no "Here is your reply:".
    2. strictly adhere to the tone profile. if they ask for lowercase, use lowercase. if they ask for slang, use slang.
    3. keep it short and human. under 2 sentences.
    4. never sound like an AI assistant.
  `;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: prompt }]
  });

  return response.choices[0].message.content.trim();
}
