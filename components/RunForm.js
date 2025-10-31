import { useState } from 'react'

export default function RunForm({ onRunAdded }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    distance: '',
    time: '',
    pace: '',
    notes: '',
    feeling: 'good'
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const calculatePace = () => {
    if (formData.distance && formData.time) {
      const distance = parseFloat(formData.distance)
      const timeParts = formData.time.split(':')
      const minutes = parseInt(timeParts[0]) || 0
      const seconds = parseInt(timeParts[1]) || 0
      const totalMinutes = minutes + (seconds / 60)
      const paceMinutes = totalMinutes / distance
      const paceMins = Math.floor(paceMinutes)
      const paceSecs = Math.round((paceMinutes - paceMins) * 60)
      return `${paceMins}:${paceSecs.toString().padStart(2, '0')}`
    }
    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const runData = {
        ...formData,
        id: Date.now().toString(),
        pace: calculatePace()
      }

      // Store in Raindrop SmartBucket
      const response = await fetch('/api/save-run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(runData)
      })

      if (response.ok) {
        onRunAdded(runData)
        setFormData({
          date: new Date().toISOString().split('T')[0],
          distance: '',
          time: '',
          pace: '',
          notes: '',
          feeling: 'good'
        })
      }
    } catch (error) {
      console.error('Error saving run:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Run</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="input"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Distance (miles)</label>
            <input
              type="number"
              step="0.1"
              name="distance"
              value={formData.distance}
              onChange={handleChange}
              className="input"
              placeholder="3.1"
              required
            />
          </div>

          <div>
            <label className="label">Time (MM:SS)</label>
            <input
              type="text"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="input"
              placeholder="28:30"
              pattern="[0-9]{1,2}:[0-9]{2}"
              required
            />
          </div>
        </div>

        <div>
          <label className="label">How did you feel?</label>
          <select
            name="feeling"
            value={formData.feeling}
            onChange={handleChange}
            className="input"
          >
            <option value="great">🤩 Great</option>
            <option value="good">😊 Good</option>
            <option value="okay">😐 Okay</option>
            <option value="tired">😴 Tired</option>
            <option value="struggling">😫 Struggling</option>
          </select>
        </div>

        <div>
          <label className="label">Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="input"
            rows="3"
            placeholder="How was the run? Weather? Route? Any thoughts?"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary w-full disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : 'Add Run'}
        </button>
      </form>
    </div>
  )
}