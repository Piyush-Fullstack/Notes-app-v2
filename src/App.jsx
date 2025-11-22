import React, { useState } from 'react'
import './App.css'

const App = () => {

  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')
  const [task, settask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()
    const copytask = [...task]
    copytask.push({ title, details })
    settask(copytask)

    settitle('')
    setdetails('')
  }

  const deletetask = (idx) => {
    const copytask = [...task]
    copytask.splice(idx, 1)
    settask(copytask)
  }

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row justify-center items-start pt-16 pb-12 px-4 md:px-0 bg-indigo-50">
      
      <form
        onSubmit={submitHandler}
        className="h-[480px] w-full max-w-sm md:w-[420px] bg-white shadow-2xl rounded-3xl flex flex-col items-center gap-7 py-10 px-6 border border-indigo-100 mb-10 md:mb-0 md:mr-10 transition-all duration-300 hover:shadow-indigo-300/50"
      >
        <h1 className="text-4xl font-extrabold text-center text-indigo-700 tracking-tight">Create Note 📝</h1>

        <input 
          type="text"
          value={title}
          onChange={(e) => settitle(e.target.value)}
          placeholder="Enter Note Title"
          className="border-b-2 border-indigo-300 bg-indigo-50 rounded-t-lg p-3 w-[90%] font-semibold text-gray-700 placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors duration-200 shadow-inner"
        />

        <textarea
          value={details}
          onChange={(e) => setdetails(e.target.value)}
          placeholder="Enter details of your note..."
          className="border-2 border-indigo-200 rounded-xl h-48 w-[90%] p-4 font-medium text-gray-700 placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none transition-all duration-200 shadow-md bg-white"
        />

        <button 
          type="submit"
          className="rounded-full w-40 bg-indigo-600 text-white h-12 text-xl font-bold tracking-wider transition-all duration-300 hover:bg-indigo-700 transform hover:scale-[1.02] shadow-lg hover:shadow-xl hover:shadow-indigo-400/50"
        >
          Add Note
        </button>
      </form>

      <div className="bg-white p-6 md:p-10 w-full max-w-3xl rounded-3xl shadow-2xl border border-indigo-100 transition-all duration-300 hover:shadow-indigo-300/50">
        <h1 className="text-3xl font-extrabold text-center text-indigo-700 mb-8">Your Notes 📖</h1>
        
        <div className="flex flex-wrap gap-8 mt-6 justify-center">
          {task.map((elem, idx) => (
            <div 
              key={idx}
              className="h-56 w-full sm:w-56 p-4 rounded-xl bg-yellow-100 shadow-lg border-t-4 border-yellow-400 transform hover:scale-[1.03] transition-transform duration-300 cursor-pointer"
            >
              <h2 className="text-xl font-bold text-gray-800 truncate mb-2">{elem.title}</h2>
              <p className="text-sm text-gray-600 overflow-hidden h-32">
                {elem.details}
              </p>

              {/* Fixed delete function */}
              <button 
                onClick={() => deletetask(idx)} 
                className="w-full bg-red-600 text-white mt-2 py-1 rounded"
              >
                Delete Note
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
