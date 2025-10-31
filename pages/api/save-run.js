import Raindrop from '@liquidmetal-ai/lm-raindrop'

// Initialize Raindrop client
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
    console.log('Using local fallback for save-run')
    return res.status(200).json({ success: true, run: req.body })
  }

  try {
    const runData = req.body
    const raindrop = getClient()
    
    // Store the run in SmartBucket for semantic search
    await raindrop.bucket.upload({
      bucketName: process.env.RAINDROP_SMARTBUCKET_NAME,
      object: {
        key: `run-${runData.id}.json`,
        body: JSON.stringify(runData),
        metadata: {
          type: 'run',
          date: runData.date,
          distance: runData.distance.toString(),
          feeling: runData.feeling,
          pace: runData.pace || 'N/A'
        }
      }
    })

    // Store in SmartMemory for AI analysis
    await raindrop.putMemory.create({
      content: `Run completed: ${runData.distance} miles in ${runData.time}. Feeling: ${runData.feeling}. Pace: ${runData.pace || 'N/A'}. Notes: ${runData.notes || 'No notes'}`,
      sessionId: 'runner-session',
      smartMemoryLocation: {
        smart_memory: {
          name: process.env.RAINDROP_SMARTMEMORY_NAME,
          application_name: process.env.RAINDROP_APPLICATION_NAME,
          version: process.env.RAINDROP_APPLICATION_VERSION,
        },
      },
    })

    res.status(200).json({ success: true, run: runData })
  } catch (error) {
    console.error('Error saving run:', error)
    res.status(500).json({ error: 'Failed to save run' })
  }
}