import { useState } from 'react'
import FacialExpression from './components/FacialExpression'
import MoodSongs from './components/MoodSong'

const App = () => {

  const [songs, setSongs] = useState([
  
  ])

  return (
    <div className='w-full min-h-screen bg-gradient-to-br from-[#D14FFF] via-[#FF5F6D] to-[#FFB347] md:p-12 flex justify-center '>

      <div className='w-full sm:min-h-full min-h-screen items-start flex flex-col bg-gradient-to-br from-[#555] via-[#2255] to-[#555] shadow-xl px-8 py-4 rounded-lg gap-10'>

        <div className='  md:flex w-full  '>
          <h1 className=' absolute text-white md:text-2xl' style={{fontFamily:""}}> <span className='text-white font-bold shadow-lg bg-yellow-400 px-2 rounded'>M</span> MoodyPlayer</h1>
          <div className='text-white flex flex-col mx-auto md:gap-2 md:mt-8 mt-12'>
            <h2 className='md:text-5xl sm:text-4xl text-[1.8rem] sm:text-5xl'
            style={{fontFamily:"poppins"}}>Listen to Your Mood</h2>
            <p className='md:text-2xl'>Music that resonates with your emotions 💞</p></div></div>

        <div className='md:flex sm:flex w-full h-full '>
          <FacialExpression songs={songs} setSongs={setSongs} />
          <MoodSongs songs={songs} />
        </div>
      </div></div>
  )
}

export default App
