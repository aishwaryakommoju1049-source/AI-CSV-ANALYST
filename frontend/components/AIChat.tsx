'use client'

import { useState } from 'react'
import axios from 'axios'

export default function AIChat() {

  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)

  const askAI = async () => {

    if (!question) return

    setLoading(true)

    try {

      const response = await axios.post(
        'http://127.0.0.1:8000/ask-ai',
        {
          question
        }
      )

      setAnswer(response.data.answer)

    } catch (error) {

      console.log(error)

    } finally {

      setLoading(false)

    }
  }

  return (

    <div className='bg-gray-800 p-6 rounded-2xl mt-10'>

      <h2 className='text-2xl font-bold mb-4'>
        AI Analyst Assistant
      </h2>

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className='w-full p-4 rounded bg-gray-900'
        rows={4}
        placeholder='Ask questions about your dataset...'
      />

      <button
        onClick={askAI}
        className='bg-green-500 hover:bg-green-600 px-5 py-2 rounded-xl mt-4'
      >
        Ask AI
      </button>

      {loading && (
        <p className='mt-4'>
          Thinking...
        </p>
      )}

      {answer && (

        <div className='mt-6 bg-gray-900 p-4 rounded-xl whitespace-pre-wrap'>

          {answer}

        </div>

      )}

    </div>

  )
}