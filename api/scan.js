module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server API key is not configured.' });
  }

  try {
    const { imageBase64, mimeType } = req.body || {};
    if (!imageBase64 || !mimeType) {
      return res.status(400).json({ error: 'Missing image data.' });
    }

    const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: 'Extract every purchased grocery item and its final price from this bill image. Ignore totals, subtotals, taxes, and discounts. Return strictly valid JSON in this format: {"items":[{"name":"Item Name","price":45.00}]}'
              },
              {
                inlineData: {
                  mimeType: mimeType,
                  data: imageBase64
                }
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: 'application/json'
        }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      const statusCode = response.status === 404 ? 502 : response.status;
      return res.status(statusCode).json({
        error: data.error?.message || `Gemini API error (${response.status})`
      });
    }

    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '{"items":[]}';
    const cleanedText = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleanedText);
    return res.status(200).json({ items: Array.isArray(parsed.items) ? parsed.items : [] });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to scan bill: ' + err.message });
  }
};
