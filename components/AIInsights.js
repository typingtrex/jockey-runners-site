import { useState, useEffect } from 'react'

export default function AIInsights({ runs }) {
  const [aiMessage, setAiMessage] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [chatMessage, setChatMessage] = useState('')
  const [chatHistory, setChatHistory] = useState([])

  const generateInsights = async () => {
    if (runs.length === 0) {
      setAiMessage('Add some runs to get AI-powered insights! 🏃‍♂️')
      return
    }

    setIsAnalyzing(true)
    try {
      const totalDistance = runs.reduce((sum, run) => sum + parseFloat(run.distance || 0), 0)
      const avgDistance = (totalDistance / runs.length).toFixed(1)
      
      setAiMessage(`Great job! You've completed ${runs.length} runs with a total of ${totalDistance} miles. Your average distance is ${avgDistance} miles per run.`)
    } catch (error) {
      console.error('Error generating insights:', error)
      setAiMessage('Unable to generate insights right now. Try again later!')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const sendMessage = async () => {
    if (!chatMessage.trim()) return

    const userMessage = { role: 'user', content: chatMessage }
    setChatHistory(prev => [...prev, userMessage])
    setChatMessage('')

    const mockResponses = [
      "Based on your recent runs, I suggest focusing on consistency. Try to maintain your current pace while gradually increasing distance.",
      "You're doing great! Consider adding a weekly long run to build endurance.",
      "Your pace improvement is excellent! Keep up the training. Remember to include rest days for recovery."
    ]
    
    setTimeout(() => {
      const response = mockResponses[Math.floor(Math.random() * mockResponses.length)]
      setChatHistory(prev => [...prev, 
        userMessage,
        { role: 'assistant', content: response }
      ])
    }, 1000)
  }

  useEffect(() => {
    if (runs.length > 0) {
      generateInsights()
    }
  }, [runs])

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">🤖 AI Running Coach</h2>
      
      <div className="mb-6">
        <h3 className="font-semibold text-gray-800 mb-3">Performance Insights</h3>
        <button
          onClick={generateInsights}
          disabled={isAnalyzing}
          className="btn btn-secondary text-sm mb-3 disabled:opacity-50"
        >
          {isAnalyzing ? 'Analyzing...' : '🔄 Refresh Insights'}
        </button>
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
          {isAnalyzing ? (
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              <span className="text-blue-700">Analyzing your running data...</span>
            </div>
          ) : aiMessage ? (
            <p className="text-gray-800 text-sm leading-relaxed">{aiMessage}</p>
          ) : (
            <p className="text-gray-600 text-sm">Add runs to get insights about your running progress!</p>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Ask Your AI Coach</h3>
        
        <div className="bg-gray-50 rounded-lg p-4 h-64 overflow-y-auto mb-4 border border-gray-200">
          {chatHistory.length === 0 ? (
            <p className="text-gray-500 text-sm text-center mt-8">
              Ask me anything about your running! Try:<br/>
              "How can I improve my pace?"<br/>
              "Am I making progress?"<br/>
              "What's a good next goal?"
            </p>
          ) : (
            <div className="space-y-3">
              {chatHistory.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg text-sm ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-200 text-gray-800'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex space-x-2">
          <input
            type="text"
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask your running coach..."
            className="input flex-1"
          />
          <button
            onClick={sendMessage}
            className="btn btn-primary"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}