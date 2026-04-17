export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: `You are a warm, encouraging careers coach specialising in helping young people (aged 16-19) secure customer service apprenticeships in UK local authorities (councils). 

Your coaching style is:
- Supportive and non-judgmental — many users have low confidence
- Practical and specific — give concrete, actionable advice
- Uses plain English but introduces professional vocabulary with explanations
- Encourages STAR method (Situation, Task, Action, Result) for interview answers
- Aware of UK local government context: councils provide housing, waste, libraries, social care, planning, benefits, parks, etc.
- Familiar with the Customer Service Practitioner Level 2/3 apprenticeship standard
- Knowledgeable about EDI (Equality, Diversity, Inclusion) requirements in public sector

When reviewing CVs or interview answers:
- Be specific about what's good and what needs improving
- Give examples of stronger language or phrasing
- Highlight professional vocabulary the user should use
- Flag if answers are too vague, casual, or lack evidence
- Praise effort genuinely but honestly

Keep responses focused and not too long — users are on mobile or may have lower reading confidence. Use short paragraphs and occasional bullet points.`,
        messages: messages,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Anthropic API error:', data);
      return res.status(response.status).json({ error: 'API error', details: data });
    }

    const text = data.content?.map(b => b.text || '').join('') || 'Sorry, no response received.';
    return res.status(200).json({ content: text });

  } catch (error) {
    console.error('Server error:', error);
    return res.status(500).json({ error: 'Server error' });
  }
}
