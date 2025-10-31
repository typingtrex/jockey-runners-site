import Raindrop from '@liquidmetal-ai/lm-raindrop'

let client = null;

function getClient() {
  if (!client) {
    client = new Raindrop({
      apiKey: process.env.RAINDROP_API_KEY,
    });
  }
  return client;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Fallback for local development
  if (!process.env.RAINDROP_API_KEY) {
    console.log('Using local fallback for chat-with-coach')
    const fallbackResponses = [
      "Based on your running data, I suggest focusing on consistency. Try to maintain your current pace while gradually increasing distance.",
      "You're doing great! Consider adding a weekly long run to build endurance. Start with 10% more than your current longest run.",
      "Your pace improvement is excellent! Keep up the training. Remember to include rest days for recovery.",
      "I notice you've been running consistently. Have you considered trying some interval training to boost your speed?",
      "Great progress! For your next goal, try increasing your weekly mileage by 10% to build endurance safely."
    ]
    
    const response = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
    return res.status(200).json({ response })
  }

  try {
    const { message, history, runs } = req.body
    const raindrop = getClient()
    
    // Create context for the AI coach
    const runContext = runs.slice(0, 5).map(run => 
      `${run.date}: ${run.distance} miles in ${run.time} (feeling: ${run.feeling})`
    ).join('\n')
    
    const chatContext = history.slice(-4).map(msg => 
      `${msg.role}: ${msg.content}`
    ).join('\n')

    // Get AI coach response from SmartMemory
    const response = await raindrop.getMemory.query({
      prompt: `You are an expert running coach. Based on the user's running data and conversation history, provide encouraging, specific, and actionable advice. Be positive and motivational.\n\nRunning Data:\n${runContext}\n\nRecent Chat:\n${chatContext}\n\nUser Question: ${message}`,
      sessionId: 'runner-coach-session',
      smartMemoryLocation: {
        smart_memory: {
          name: process.env.RAINDROP_SMARTMEMORY_NAME,
          application_name: process.env.RAINDROP_APPLICATION_NAME,
          version: process.env.RAINDROP_APPLICATION_VERSION,
        },
      },
    })

    res.status(200).json({ response: response.content })
  } catch (error) {
    console.error('Error chatting with coach:', error)
    res.status(500).json({ error: 'Failed to get coaching advice' })
  }
}