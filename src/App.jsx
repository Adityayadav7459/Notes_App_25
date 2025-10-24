import React from 'react'
import { useState } from 'react';
import { X } from 'lucide-react';

const App = () => {
  
  const [Title, setTitle] = useState("");
  const [Description, setDescription] = useState("");

  const [Task, setTask] = useState([]);

  // Delete a note by index
  const deleteNote = (idx) => {
    setTask((prev) => prev.filter((_, i) => i !== idx));
  }




  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...Task];
    copyTask.push({
      Title: Title,
      Description: Description
    });

    setTask(copyTask);
    console.log("Title:", Title);
    console.log("Description:", Description);




setTitle("");
    setDescription("");
  }


  return (
    <div className="min-h-screen bg-black text-white flex flex-col lg:flex-row items-stretch">

      <main className="w-full lg:w-1/2 flex justify-center items-start p-6">
        <form onSubmit={(e) => submitHandler(e)} className="w-full max-w-3xl bg-black m-4 p-6 rounded-lg shadow-lg flex flex-col lg:flex-row gap-6 lg:items-start">

          <div className='flex w-full lg:w-1/2 items-start flex-col gap-6 justify-between'>

          <h1 className='text-2xl lg:text-3xl font-bold mb-4'>Add a New Note</h1>

            <input
              type="text"
              placeholder="Enter Topic"
              className='px-4 py-3 font-bold border border-gray-300 w-full rounded-lg text-white'
              value={Title}
              onChange={(e) => {
                setTitle(e.target.value);
                
              }}
            />

            <textarea
              placeholder="Enter Description" className='px-4 py-3 w-full border border-gray-300 rounded-lg text-white' 
              value={Description}
              onChange={(e) => {
                setDescription(e.target.value);
              }}
            />

            <button className="bg-blue-500 hover:bg-blue-700 active:bg-blue-800 text-white font-bold py-2 px-4 rounded w-max">
              Add Note
            </button>

          </div>

         

        </form>
      </main>

      <aside className="w-full lg:w-1/2 p-6 lg:p-10 border-t lg:border-t-0 lg:border-l-2 text-sm">
        <h1 className='text-2xl lg:text-3xl font-bold mb-4'>Your Notes</h1>
        <div className='flex gap-5 flex-wrap items-start justify-start mt-6 text-black font-medium overflow-auto'>

          {Task.map((task, index) => {
            return (
              <div key={index} className='relative bg-cover w-40 rounded-2xl flex flex-col bg-white items-start justify-start px-4 py-3 min-h-[120px]'>
                {/* delete button top-right */}
                <button onClick={() => deleteNote(index)} aria-label={`Delete note ${index}`} className="absolute top-2 right-2 text-black hover:text-red-500">
                  <X size={16} />
                </button>
                
                <h2 className='font-bold text-lg text-gray-900 w-full'>{task.Title}</h2>
                <p className='text-sm text-gray-700 mt-2 w-full whitespace-pre-wrap wrap-break-word'>{task.Description}</p>
              </div>
            );
          })}

          </div>
          


      </aside>
          </div>

  )
}

export default App