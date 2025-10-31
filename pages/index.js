import { useState, useEffect } from 'react'
import Head from 'next/head'
import RunForm from '../components/RunForm'
import RunList from '../components/RunList'
import AIInsights from '../components/AIInsights'
import Goals from '../components/Goals'

export default function Home() {
  const [runs, setRuns] = useState([])
  const [goals, setGoals] = useState([])
  const [insights, setInsights] = useState([])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Head>
        <title>AI Running Progress Tracker</title>
        <meta name="description" content="Track your runs with AI-powered insights" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🏃‍♂️ AI Running Progress Tracker
          </h1>
          <p className="text-xl text-gray-600">
            Track your runs, get AI insights, and achieve your goals
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Run Input */}
          <div className="space-y-6">
            <RunForm onRunAdded={(run) => setRuns([run, ...runs])} />
            <Goals goals={goals} onGoalsUpdate={setGoals} />
          </div>

          {/* Middle Column - Run History */}
          <div className="lg:col-span-1">
            <RunList runs={runs} />
          </div>

          {/* Right Column - AI Insights */}
          <div>
            <AIInsights runs={runs} insights={insights} />
          </div>
        </div>
      </main>
    </div>
  )
}