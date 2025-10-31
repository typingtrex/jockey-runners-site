# AI Running Progress Tracker

An AI-powered running progress tracker built with Next.js, Raindrop, and Netlify. Track your runs, get personalized AI insights, and achieve your fitness goals.

## Features

🏃‍♂️ **Run Tracking** - Log distance, time, pace, and feelings about each run  
🤖 **AI Coach** - Get personalized insights and advice from your AI running coach  
📊 **Progress Analytics** - Visualize your running progress with intelligent analysis  
🎯 **Goal Setting** - Set and track running goals with progress monitoring  
🔍 **Smart Search** - Search through your running history using natural language  

## Tech Stack

- **Frontend**: Next.js 15 with React 19
- **Styling**: Tailwind CSS
- **Backend**: Netlify Serverless Functions
- **AI & Storage**: LiquidMetal Raindrop (SmartBucket, SmartMemory, SmartSQL)
- **Deployment**: Netlify

## Getting Started

### Prerequisites

- Node.js 18+
- Netlify account
- LiquidMetal account

### Installation

1. Clone and install dependencies:
```bash
git clone <your-repo>
cd runner-progress-tracker
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
# Fill in your Raindrop API keys
```

3. Run locally:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Deployment

### Netlify + LiquidMetal Integration

1. **Install LiquidMetal Extension**
   - Go to your Netlify dashboard
   - Click Extensions → Search "LiquidMetal" → Install

2. **Configure API Key**
   - Get API key from [liquidmetal.run](https://liquidmetal.run)
   - Add it to the extension settings

3. **Provision Resources**
   - Click "Provision LiquidMetal Resources"
   - Wait 30-60 seconds for setup

4. **Deploy**
   ```bash
   npm run build
   # Deploy to Netlify (connected to your repo)
   ```

The extension automatically configures all necessary environment variables:
- `RAINDROP_API_KEY`
- `RAINDROP_APPLICATION_NAME`
- `RAINDROP_SMARTBUCKET_NAME`
- `RAINDROP_SMARTMEMORY_NAME`
- `RAINDROP_SMARTSQL_NAME`

## How It Works

### Data Storage
- **SmartBucket**: Stores run data with semantic search capabilities
- **SmartMemory**: Maintains conversation context and generates AI insights
- **SmartSQL**: Handles structured goal and achievement data

### AI Features
- **Performance Analysis**: Automatically analyzes your running patterns
- **Personalized Coaching**: Chat with an AI coach that knows your history
- **Goal Recommendations**: Suggests achievable goals based on your progress

### API Endpoints
- `POST /api/save-run` - Store new run data
- `POST /api/analyze-runs` - Generate AI insights
- `POST /api/chat-with-coach` - Chat with AI running coach

## Project Structure

```
runner-progress-tracker/
├── components/          # React components
│   ├── RunForm.js      # Run input form
│   ├── RunList.js      # Run history display
│   ├── AIInsights.js   # AI coach interface
│   └── Goals.js        # Goal management
├── pages/              # Next.js pages
│   ├── api/           # API routes
│   └── index.js       # Main dashboard
├── styles/            # Global styles
├── netlify/           # Netlify configuration
└── public/            # Static assets
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Deploy to Netlify for testing
5. Submit a pull request

## License

MIT License - see LICENSE file for details