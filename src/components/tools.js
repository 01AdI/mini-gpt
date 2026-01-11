const toolDeclarations = [
  {
    functionDeclarations: [
      {
        name: "getWeatherData",
        description:
          "Get weather for a city. You MUST provide a specific date in YYYY-MM-DD format. Calculate the date yourself based on the 'Today's Date' provided in your instructions.",
        parameters: {
          type: "OBJECT",
          properties: {
            city: { type: "STRING", description: "City name" },
            date: {
              type: "STRING",
              description: "The specific date in YYYY-MM-DD format.",
            },
          },
          required: ["city", "date"],
        },
      },

      {
        name: "getKnowledge",
        description:
          "Get factual information about history, science, or people from Wikipedia",
        parameters: {
          type: "OBJECT",
          properties: {
            topic: { type: "STRING", description: "The topic to search for" },
          },
          required: ["topic"],
        },
      },

      // TOOL 3: GLOBAL NEWS
      {
        name: "getNews",
        description:
          "Get the latest news headlines about a specific topic or country.",
        parameters: {
          type: "OBJECT",
          properties: {
            query: {
              type: "STRING",
              description: "The topic, e.g., 'technology', 'India', 'AI'",
            },
          },
          required: ["query"],
        },
      },

      // TOOL 4: CURRENCY CONVERTER
      {
        name: "convertCurrency",
        description:
          "Convert an amount from one currency to another using real-time rates.",
        parameters: {
          type: "OBJECT",
          properties: {
            from: {
              type: "STRING",
              description: "Source currency code (e.g., USD, INR)",
            },
            to: {
              type: "STRING",
              description: "Target currency code (e.g., EUR, GBP)",
            },
            amount: { type: "NUMBER", description: "The amount to convert" },
          },
          required: ["from", "to", "amount"],
        },
      },
    ],
  },
];

module.exports = toolDeclarations; // Exporting the ARRAY
