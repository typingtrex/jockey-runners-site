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
    console.log('Using local fallback for analyze-runs')
    const { runs } = req.body
    const totalDistance = runs.reduce((sum, run) => sum + parseFloat(run.distance || 0), 0)
    const avgDistance = runs.length > 0 ? (totalDistance / runs.length).toFixed(1) : 0
    
    let insight = `Great job! You've completed ${runs.length} runs with a total of ${totalDistance} miles. Your average distance is ${avgDistance} miles per run. `
    
    if (runs.length >= 3) {
      insight += "You've been consistent with multiple recent runs - keep up the momentum! "
    }
    
    if (totalDistance > 50) {
      insight += "You're building a solid running base. Consider setting a new distance goal!"
    } else if (totalDistance > 20) {
      insight += "Great progress! Try to maintain consistency and gradually increase your weekly mileage."
    } else {
      insight += "Good start! Focus on building a routine with 2-3 runs per week."
    }
    
    return res.status(200).json({ insight })
  }

  try {
    const { runs } = req.body
    const raindrop = getClient()
    
    // Create context for AI analysis
    const runSummary = runs.map(run => 
      `Run: ${run.distance} miles in ${run.time}, Feeling: ${run.feeling}, Date: ${run.date}`
    ).join('\n')
    
    // Get AI insights from SmartMemory
    const response = await raindrop.getMemory.query({
      prompt: `Analyze this running data and provide encouraging, specific insights about progress, consistency, and recommendations for improvement:\n\n${runSummary}`,
      sessionId: 'runner-session',
      smartMemoryLocation: {
        smart_memory: {
          name: process.env.RAINDROP_SMARTMEMORY_NAME,
          application_name: process.env.RAINDROP_APPLICATION_NAME,
          version: process.env.RAINDROP_APPLICATION_VERSION,
        },
      },
    })

    res.status(200).json({ insight: response.content })
  } catch (error) {
    console.error('Error analyzing runs:', error)
    res.status(500).json({ error: 'Failed to analyze runs' })
  }
}