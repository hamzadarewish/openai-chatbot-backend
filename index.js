const functions = require('firebase-functions');
const axios = require('axios');

exports.chat = functions.https.onRequest(async (req, res) => {
  const prompt = req.body.prompt;
  const apiKey = functions.config().openai.key;

  if (!prompt) {
    return res.status(400).json({ error: 'Missing prompt' });
  }

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }]
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        }
      }
    );

    const reply = response.data.choices[0].message.content;
    return res.status(200).json({ text: reply });
  } catch (error) {
    console.error('OpenAI error:', error.message);
    return res.status(500).json({ error: 'Failed to get response from OpenAI' });
  }
});
