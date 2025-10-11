# Groq Server

A Node.js/Express server that provides text-to-speech (TTS) and chat completion endpoints using the Groq API.

## Features

- 🎙️ **Text-to-Speech (TTS)**: Convert text to speech using Groq's PlayAI TTS model
- 💬 **Chat Completions**: Interactive chat using Groq's LLaMA 3.3 70B model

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

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

Add your Groq API key to the `.env` file:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=8004
```

### 4. Start the Server

```bash
npm start
```

The server will start on `http://localhost:8004` (or the PORT specified in your `.env` file).
