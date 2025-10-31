import { useState } from 'react'

export default function Goals({ goals, onGoalsUpdate }) {
  const [newGoal, setNewGoal] = useState({
    title: '',
    target: '',
    unit: 'miles',
    deadline: ''
  })
  const [isAddingGoal, setIsAddingGoal] = useState(false)

  const handleAddGoal = () => {
    if (newGoal.title && newGoal.target) {
      const goal = {
        id: Date.now().toString(),
        ...newGoal,
        createdAt: new Date().toISOString(),
        progress: 0
      }
      onGoalsUpdate([...goals, goal])
      setNewGoal({
        title: '',
        target: '',
        unit: 'miles',
        deadline: ''
      })
      setIsAddingGoal(false)
    }
  }

  const calculateProgress = (goal) => {
    // This would normally calculate based on actual runs
    // For now, return mock progress
    return Math.floor(Math.random() * 80)
  }

  const deleteGoal = (goalId) => {
    onGoalsUpdate(goals.filter(goal => goal.id !== goalId))
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">🎯 Running Goals</h2>
        <button
          onClick={() => setIsAddingGoal(!isAddingGoal)}
          className="btn btn-primary text-sm"
        >
          {isAddingGoal ? 'Cancel' : '+ Add Goal'}
        </button>
      </div>

      {isAddingGoal && (
        <div className="bg-blue-50 rounded-lg p-4 mb-6 border border-blue-200">
          <div className="space-y-4">
            <div>
              <label className="label text-sm">Goal Title</label>
              <input
                type="text"
                value={newGoal.title}
                onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                className="input"
                placeholder="Run 100 miles this month"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label text-sm">Target</label>
                <input
                  type="number"
                  value={newGoal.target}
                  onChange={(e) => setNewGoal({...newGoal, target: e.target.value})}
                  className="input"
                  placeholder="100"
                />
              </div>
              
              <div>
                <label className="label text-sm">Unit</label>
                <select
                  value={newGoal.unit}
                  onChange={(e) => setNewGoal({...newGoal, unit: e.target.value})}
                  className="input"
                >
                  <option value="miles">Miles</option>
                  <option value="runs">Runs</option>
                  <option value="minutes">Minutes</option>
                </select>
              </div>
            </div>

            <div>
              <label className="label text-sm">Deadline (optional)</label>
              <input
                type="date"
                value={newGoal.deadline}
                onChange={(e) => setNewGoal({...newGoal, deadline: e.target.value})}
                className="input"
              />
            </div>

            <button
              onClick={handleAddGoal}
              className="btn btn-primary w-full"
            >
              Add Goal
            </button>
          </div>
        </div>
      )}

      {goals.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p className="text-lg mb-2">No goals yet</p>
          <p className="text-sm">Set your first running goal to stay motivated! 🎯</p>
        </div>
      ) : (
        <div className="space-y-4">
          {goals.map((goal) => {
            const progress = calculateProgress(goal)
            const daysLeft = goal.deadline ? 
              Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24)) : 
              null

            return (
              <div key={goal.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{goal.title}</h3>
                    <p className="text-sm text-gray-600">
                      Target: {goal.target} {goal.unit}
                      {daysLeft !== null && (
                        <span className="ml-2">
                          ({daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'})
                        </span>
                      )}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteGoal(goal.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">{progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        progress >= 80 ? 'bg-green-500' :
                        progress >= 50 ? 'bg-yellow-500' :
                        'bg-blue-500'
                      }`}
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          )}
        </div>
      )}
    </div>
  )
}