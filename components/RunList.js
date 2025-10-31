export default function RunList({ runs }) {
  const getFeelingEmoji = (feeling) => {
    const feelings = {
      great: '🤩',
      good: '😊',
      okay: '😐',
      tired: '😴',
      struggling: '😫'
    }
    return feelings[feeling] || '😊'
  }

  const formatTime = (time) => {
    if (!time) return 'N/A'
    return time
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Runs</h2>
      
      {runs.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p className="text-lg mb-2">No runs yet</p>
          <p className="text-sm">Start by adding your first run! 🏃‍♂️</p>
        </div>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {runs.map((run) => (
            <div
              key={run.id}
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">{getFeelingEmoji(run.feeling)}</span>
                  <span className="font-semibold text-gray-900">
                    {formatDate(run.date)}
                  </span>
                </div>
                <div className="text-right">
                  <div className="font-bold text-blue-600">
                    {run.distance} mi
                  </div>
                  <div className="text-sm text-gray-600">
                    {formatTime(run.time)}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-600">
                  Pace: <span className="font-medium">{run.pace || 'N/A'}/mi</span>
                </div>
              </div>
              
              {run.notes && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-sm text-gray-700 italic">{run.notes}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      
      {runs.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {runs.length}
              </div>
              <div className="text-gray-600">Total Runs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {runs.reduce((sum, run) => sum + parseFloat(run.distance || 0), 0).toFixed(1)}
              </div>
              <div className="text-gray-600">Total Miles</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}