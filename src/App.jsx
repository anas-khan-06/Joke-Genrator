import { useState } from 'react';

function App() {
  const [getsetup, setGetsetup] = useState('');
  const [getpl, setGetPl] = useState('');
  const [sj, setSj] = useState(false);

  const fetchJoke = () => {
    fetch('https://official-joke-api.appspot.com/jokes/random')
      .then(res => res.json())
      .then(data => {
        setGetsetup(data.setup);
        setGetPl(data.punchline);
        setSj(true);
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200 p-6">
  
      {sj && (
        <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-md transform transition-transform duration-500 hover:scale-105 hover:rotate-1 hover:shadow-3xl">
          <h1 className="text-2xl font-extrabold mb-6 text-purple-600">🎭 Random Joke</h1>
          <p className="text-lg font-semibold mb-4">{getsetup}</p>
          <p className="text-gray-700 text-base">{getpl}</p>
        </div>
      )}

      
      <button
        onClick={fetchJoke}
        className="
          mt-10 
          bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 
          text-white font-bold py-4 px-8 
          rounded-full 
          shadow-xl 
          transform 
          hover:scale-110 hover:rotate-1 hover:shadow-2xl
          transition 
          duration-500 ease-in-out
        "
      >
        Get Joke
      </button>
    </div>
  );
}

export default App;
