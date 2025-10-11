# Groq Server

A Node.js/Express server that provides text-to-speech (TTS) and chat completion endpoints using the Groq API.

## Features

- 🎙️ **Text-to-Speech (TTS)**: Convert text to speech using Groq's PlayAI TTS model
- 💬 **Chat Completions**: Interactive chat using Groq's LLaMA 3.3 70B model
- ⚡ **Fast & Simple**: Lightweight Express server with minimal dependencies
- 🔒 **Secure**: Environment-based API key management

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Groq API Key** - [Get yours here](https://console.groq.com/)

## Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd groq-server
```

### 2. Install Dependencies

```bash
npm install
```

This will install the following packages:
- `express` - Web framework
- `groq-sdk` - Official Groq SDK
- `dotenv` - Environment variable management

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
touch .env
```

Add your Groq API key to the `.env` file:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=8004
```

**How to get your Groq API Key:**
1. Visit [console.groq.com](https://console.groq.com/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key and paste it in your `.env` file

⚠️ **Important**: Never commit your `.env` file to version control. Add it to `.gitignore`:

```bash
echo ".env" >> .gitignore
```

## Usage

### Start the Server

```bash
npm start
```

Or directly with Node:

```bash
node test-groq.js
```

The server will start on `http://localhost:8004` (or the PORT specified in your `.env` file).

You should see:
```
Server is running on http://localhost:8004
```

## API Endpoints

### 1. Health Check

Check if the server is running.

**Endpoint:** `GET /`

**Example:**
```bash
curl http://localhost:8004/
```

**Response:**
```json
{
  "status": "Server is running",
  "endpoints": ["/tts"]
}
```

### 2. Text-to-Speech (TTS)

Convert text to speech audio.

**Endpoint:** `POST /tts`

**Request Body:**
```json
{
  "text": "Hello, this is a test of the text-to-speech system.",
  "voice": "Gail-PlayAI"
}
```

**Parameters:**
- `text` (required): The text to convert to speech
- `voice` (optional): Voice to use (default: "Gail-PlayAI")

**Available Voices:**
- Gail-PlayAI
- Kai-PlayAI
- Jasper-PlayAI
- Jenna-PlayAI
- And more...

**Example with cURL:**
```bash
curl -X POST http://localhost:8004/tts \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello world!", "voice": "Gail-PlayAI"}' \
  --output audio.wav
```

**Example with JavaScript (fetch):**
```javascript
fetch('http://localhost:8004/tts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    text: 'Hello, how are you today?',
    voice: 'Gail-PlayAI'
  })
})
.then(response => response.blob())
.then(blob => {
  const audio = new Audio(URL.createObjectURL(blob));
  audio.play();
});
```

**Response:**
- Content-Type: `audio/wav`
- Body: WAV audio file buffer

### 3. Chat Completions

Get AI chat responses using LLaMA 3.3 70B model.

**Endpoint:** `POST /chat`

**Request Body:**
```json
{
  "messages": [
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "What is the capital of France?"}
  ]
}
```

**Parameters:**
- `messages` (required): Array of message objects with `role` and `content`

**Example with cURL:**
```bash
curl -X POST http://localhost:8004/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "Tell me a joke about programming"}
    ]
  }'
```

**Example with JavaScript (fetch):**
```javascript
fetch('http://localhost:8004/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    messages: [
      { role: 'user', content: 'What is machine learning?' }
    ]
  })
})
.then(response => response.json())
.then(data => console.log(data.reply));
```

**Response:**
```json
{
  "reply": "The capital of France is Paris."
}
```

## Error Handling

All endpoints return appropriate HTTP status codes:

- `200` - Success
- `400` - Bad Request (missing required parameters)
- `500` - Server Error

**Error Response Format:**
```json
{
  "error": "Error message description"
}
```

## Troubleshooting

### Issue: "Missing API Key"
**Solution:** Ensure your `.env` file exists and contains a valid `GROQ_API_KEY`.

### Issue: "EADDRINUSE: address already in use"
**Solution:** The port is already in use. Either:
- Stop the process using the port
- Change the `PORT` in your `.env` file

### Issue: "Groq API error: 401"
**Solution:** Your API key is invalid or expired. Generate a new one from the Groq console.

### Issue: "Cannot find module"
**Solution:** Run `npm install` to install all dependencies.

## Development

### Project Structure

```
groq-server/
├── node_modules/       # Dependencies
├── .env               # Environment variables (not in git)
├── package.json       # Project configuration
├── test-groq.js       # Main server file
└── README.md          # This file
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `GROQ_API_KEY` | Your Groq API key | Required |
| `PORT` | Server port number | 8004 |

## Testing the Server

### Test TTS Endpoint
```bash
# Basic test
curl -X POST http://localhost:8004/tts \
  -H "Content-Type: application/json" \
  -d '{"text": "Testing text to speech"}' \
  --output test.wav

# Play the audio (macOS)
afplay test.wav

# Play the audio (Linux)
aplay test.wav
```

### Test Chat Endpoint
```bash
curl -X POST http://localhost:8004/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'
```

## Models Used

- **TTS Model**: `playai-tts` - High-quality text-to-speech
- **Chat Model**: `llama-3.3-70b-versatile` - LLaMA 3.3 70B for versatile conversations

## Security Notes

- ⚠️ Never expose your `.env` file or commit it to version control
- 🔒 Keep your Groq API key confidential
- 🛡️ Consider adding rate limiting for production use
- 🌐 Add CORS middleware if accessing from browser applications

## Resources

- [Groq Documentation](https://console.groq.com/docs)
- [Groq Console](https://console.groq.com/)
- [Express Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/docs/)

---

Made with ❤️ using Groq API

