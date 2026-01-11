require('dotenv').config()
const express = require("express");
const main = require("./geminiLLM");
const DBConnect = require("./databse");
const User = require("./models/Chat");
const redisClient = require("./config/redis");
const cors = require("cors");
const toolDeclarations = require("./src/components/tools");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const SingIN_logIN=require("./models/User");
const path = require("path");

const JWT_SECRET = process.env.JWT_SECRET;



const app = express();
app.use(express.json());

// 1. Tell Express where the frontend "build" files are
// If you use Parcel, the folder is usually named 'dist'
app.use(express.static(path.join(__dirname, "dist")));


app.use(
  cors({
    origin: "http://localhost:1234",
     methods: ["GET", "POST", "OPTIONS"],
    credentials: true,
  })
);

const inactivityTimers = {}; // Store timers globally

// Function handlers
async function getWeatherData(city, date) {
    const apiKey = process.env.WEATHER_API_KEY;
    
    // 1. Convert the AI's string (YYYY-MM-DD) into a JS Date object
    const targetDate = new Date(date);
    const today = new Date();
    
    // Normalize to midnight for accurate day-counting
    today.setHours(0, 0, 0, 0);
    targetDate.setHours(0, 0, 0, 0);
    
    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let url;

    // 2. Decide API endpoint based on your logic
    if (diffDays >= 0 && diffDays <= 14) {
        // AI sent today's date or a date within the next 2 weeks
        // We use forecast.json because it is the most accurate for this range
        url = `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&dt=${date}&days=1&aqi=no`;
    } else if (diffDays > 14) {
        // AI sent a date far in the future
        url = `http://api.weatherapi.com/v1/future.json?key=${apiKey}&q=${city}&dt=${date}`;
    } else {
        // AI sent a date in the past
        url = `http://api.weatherapi.com/v1/history.json?key=${apiKey}&q=${city}&dt=${date}`;
    }

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.error) return { error: data.error.message };

        // Return a clean summary for Gemini to read
        const forecast = data.forecast.forecastday[0].day;
        return {
            location: data.location.name,
            date: date,
            temp: `${forecast.avgtemp_c}°C`,
            condition: forecast.condition.text,
            rain_chance: `${forecast.daily_chance_of_rain}%`,
            humidity: `${forecast.avghumidity}%`
        };
    } catch (err) {
        return { error: "Weather API is currently unreachable." };
    }
}

async function getKnowledge(topic) {
  try {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`;
    const res = await fetch(url);
    
    // Check if the response is JSON
    const contentType = res.headers.get("content-type");
    if (!res.ok || !contentType || !contentType.includes("application/json")) {
        return "I couldn't find a specific Wikipedia entry for that topic. Try a more general term.";
    }

    const data = await res.json();
    return data.extract || "No detailed summary available.";
  } catch (err) {
    return "Knowledge service currently unavailable.";
  }
}
// Function for News
async function getNews(query) {
    // Note: Add NEWSDATA_API_KEY to your .env file
    const apiKey = process.env.NEWS_API_KEY; 
    
    // Newsdata.io parameters: 
    // q = query, language = en (English), size = 5 (limit results)
    const url = `https://newsdata.io/api/1/news?apikey=${apiKey}&q=${encodeURIComponent(query)}&language=en&size=5`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.status === "success" && data.results && data.results.length > 0) {
            // Newsdata.io returns an array called 'results'
            // We map it to a clean format for Gemini to read
            return data.results.map(article => ({
                title: article.title,
                description: article.description || article.content?.slice(0, 150) + "..." || "No description available.",
                source: article.source_id
            }));
        } else {
            return "No recent news found for this topic.";
        }
    } catch (err) {
        console.error("Newsdata.io Error:", err);
        return "The news service is currently unavailable.";
    }
}
// Function for Currency
async function convertCurrency(from, to, amount) {
    try {
        // Frankfurter is a great free API that doesn't require a key
        const url = `https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`;
        const res = await fetch(url);
        
        if (!res.ok) {
            return { error: `Currency ${from} or ${to} not supported.` };
        }

        const data = await res.json();
        return {
            result: data.rates[to],
            base: from,
            target: to,
            amount: amount
        };
    } catch (err) {
        return { error: "Currency service is down." };
    }
}

const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(403).json({ error: "Access denied" });

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.userId = verified.id; // The unique MongoDB ID
    req.username = verified.username;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid Token" });
  }
};




// SIGNUP ROUTE
app.post("/signup", async (req, res) => {
  try{
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = new SingIN_logIN({ username, password: hashedPassword });
    await newUser.save();
    
    // newUser._id is now the unique user_id
    res.status(201).json({ message: "User created" });
  } 
  catch (err) {
    res.status(400).json({ error: "Username already exists" });
  }
});

// LOGIN ROUTE
app.post("/login", async (req, res) => {
  try{
      const { username, password } = req.body;
      const user = await SingIN_logIN.findOne({ username });
      
      if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({ id: user._id, username: user.username }, JWT_SECRET, { expiresIn: "24h" });
        res.json({ token, username: user.username,id: user._id  });
      }
      else {
        res.status(401).json({ error: "Invalid credentials" });
      }
  }
  catch(err){
    res.send("error: "+err);
  }
});

app.get("/chats/me", verifyToken, async (req, res) => {
    try {
        // Ensure 'User' is your Chat model
        const chats = await User.find({ userId: req.userId })
            .sort({ updatedAt: -1 })
            .select("conversationId title updatedAt");

        // Force it to be an array even if null
        res.json(chats || []); 
    } catch (err) {
        console.error("Database Error:", err);
        res.status(500).json({ error: "Failed to fetch chats from database" });
    }
});

// 3. GET SINGLE CHAT
app.get("/chat/me/:conversationId", verifyToken, async (req, res) => {
    try {
      const id = req.userId;
      const { conversationId } = req.params;
      const redisKey = `chat:${id}:${conversationId}`;
  
      let history = await redisClient.get(redisKey);
      if (history) return res.json({ history: JSON.parse(history) });
  
      const chat = await User.findOne({ userId: id, conversationId });
      if (chat) return res.json(chat);
  
      res.status(404).json({ message: "Chat not found" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
});

// 1. START CHAT
app.post("/start-chat", verifyToken, async (req, res) => {
  try {
    // Get ID from the token, not the body
    const id = req.userId; 

    // Use req.userId for the redis counter
    const conversationId = await redisClient.incr(`user:${id}:chat_counter`);
    
    res.json({ conversationId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post("/chat",verifyToken, async (req, res) => {
  try {
    const id = req.userId; // Automatically uses the unique MongoDB ID from token
    const { conversationId, msg } = req.body;
    const rediskey = `chat:${id}:${conversationId}`;

    // 1. Get history from Redis or DB
    let history = await redisClient.get(rediskey);
    if (!history) {
        const saved = await User.findOne({ userId: id, conversationId });
        history = saved ? saved.history : [];
    } else {
        history = JSON.parse(history);
    }

    // 2. Add user message
    history.push({ role: "user", parts: [{ text: msg }] });

    // 3. Context Slicing (Keep first 10 and last 10 turns)
    let historyForAI = history.length > 20 
        ? [...history.slice(0, 10), ...history.slice(-10)] 
        : history;

    // 4. Initial AI Call
    let response = await main(historyForAI, toolDeclarations);
    
    // Safety check for candidates
    if (!response.candidates || !response.candidates[0]) {
        return res.status(500).send("AI failed to generate a response.");
    }

    let content = response.candidates[0].content;

    // 5. THE AGENT LOOP
    // Check if Gemini wants to call a tool
    if (content.parts[0].functionCall) {
      const call = content.parts[0].functionCall;
      let toolResult;

      console.log(`Agent is using tool: ${call.name}`);

      if (call.name === "getWeatherData") {
        toolResult = await getWeatherData(call.args.city, call.args.date || "today");
      }
      else if (call.name === "getKnowledge") {
        toolResult = await getKnowledge(call.args.topic);
      }
      else if (call.name === "getNews") {
        toolResult = await getNews(call.args.query);
      }
      else if (call.name === "convertCurrency") {
        toolResult = await convertCurrency(call.args.from, call.args.to, call.args.amount);
      }

      // Add the AI's "Call" and your "Result" to history
      history.push(content);

      history.push({
        role: "user",
        parts: [{
          functionResponse: {
            name: call.name,
            response: { content: toolResult }
          }
        }]
      });

      // Final Call for the summary
      const finalResponse = await main(history, toolDeclarations);
      content = finalResponse.candidates[0].content;
    }

    // 6. Finalize text for the UI
    const aiText = content.parts[0].text;

    // Save final state to history
    history.push(content);
    await redisClient.set(rediskey, JSON.stringify(history));
    await redisClient.expire(rediskey, 3600);

    // Send only the text string to your React frontend
    res.send(aiText);

  } catch (err) {
    console.error("CHAT ROUTE ERROR:", err);
    res.status(500).send("The AI encountered an error processing your request.");
  }
});


// CLOSE CHAT
app.post("/close-chat", verifyToken, async (req, res) => {
  try {
    const id = req.userId; // Get ID from Token
    const { conversationId } = req.body; 
    const redisKey = `chat:${id}:${conversationId}`;

    const history = await redisClient.get(redisKey);
    if (!history) return res.json({ message: "No active chat found" });

    const historyData = JSON.parse(history);
    
    // Find the first user message to create a title
    const firstMsg = historyData.find(m => m.role === 'user' && m.parts[0].text);
    const title = firstMsg?.parts[0].text.slice(0, 40) || "New Chat";

    await User.findOneAndUpdate(
      { userId: id, conversationId: conversationId }, 
      {
        $set: {
          history: historyData,
          title: title,
        }
      },
      { upsert: true, new: true }
    );

    await redisClient.del(redisKey);
    res.json({ message: "Chat saved successfully" });
  } catch (err) {
    console.error("SAVE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

//For any request that doesn't match an API route, send index.html
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});


async function StartDB() {
  try {
    await Promise.all([DBConnect(), redisClient.connect()]);
    console.log("connected to DB");

    app.listen(process.env.PORT_NO, (req, res) => {
      console.log(`server is listening on port no ${process.env.PORT_NO}`);
    });
  } catch (err) {
    console.log("error: " + err);
  }
}

StartDB();
