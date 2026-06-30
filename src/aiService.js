function parseUserPreferences(input) {
  const query = input.toLowerCase();

  const categoryMap = {
    phone: 'Phones',
    phones: 'Phones',
    laptop: 'Laptops',
    laptops: 'Laptops',
    headphone: 'Headphones',
    headphones: 'Headphones',
    watch: 'Smartwatches',
    smartwatch: 'Smartwatches',
    smartwatches: 'Smartwatches',
  };

  const categoryMatch = query.match(/\b(phone|phones|laptop|laptops|headphone|headphones|watch|smartwatch|smartwatches)\b/);
  const category = categoryMatch ? categoryMap[categoryMatch[1]] : null;

  const priceMatch = query.match(/(?:under|below|less than|up to|budget|maximum|max)\s*\$?(\d+)/);
  const maxPrice = priceMatch ? Number(priceMatch[1]) : null;

  if (!category || !maxPrice) {
    return null;
  }

  return { category, maxPrice };
}

function filterProducts(products, preferences) {
  if (!preferences) {
    return [];
  }

  return products
    .filter((product) => product.category === preferences.category && product.price <= preferences.maxPrice)
    .sort((a, b) => a.price - b.price || a.name.localeCompare(b.name))
    .slice(0, 5)
    .map((product) => product.name);
}

function fallbackRecommendations(userInput, products) {
  const preferences = parseUserPreferences(userInput);
  return filterProducts(products, preferences);
}

export async function getRecommendations(userInput, products) {
  const preferences = parseUserPreferences(userInput);
  const localRecommendations = filterProducts(products, preferences);
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    return localRecommendations;
  }

  try {
    const prompt = `You are a product recommender. User preference: ${userInput}\n\nLocal product list:\n${JSON.stringify(products)}\n\nReturn ONLY valid JSON in this format: {"recommendedProducts":["Product Name 1","Product Name 2"]}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    if (!response.ok) {
      return localRecommendations;
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const cleanedText = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleanedText);
    const recommendationNames = Array.isArray(parsed.recommendedProducts) ? parsed.recommendedProducts : [];

    const validRecommendations = products
      .filter((product) => recommendationNames.includes(product.name))
      .filter((product) => preferences && product.category === preferences.category && product.price <= preferences.maxPrice)
      .sort((a, b) => a.price - b.price || a.name.localeCompare(b.name))
      .slice(0, 5)
      .map((product) => product.name);

    return validRecommendations.length > 0 ? validRecommendations : localRecommendations;
  } catch {
    return localRecommendations;
  }
}
