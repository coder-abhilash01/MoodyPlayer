import React, { useRef, useState,useEffect } from 'react'

const MoodSongs = ({songs}) => {
  const [isPlaying,setIsPlaying] = useState(null)
const audioRef = useRef([])

function handlePlayPause(index){
  const selectedAudio = audioRef.current[index]
  if(!selectedAudio)return
  if(selectedAudio.paused){audioRef.current.forEach((audio,i)=>{
    if(audio && i !==index)audio.pause()
  })
selectedAudio.play()
setIsPlaying(index)
}else{selectedAudio.pause()
  setIsPlaying(null)
}
}
useEffect(() => {
    setIsPlaying(null)
    audioRef.current.forEach(audio => audio?.pause()) // saare pause
  }, [songs])


  return (
    <div className='md:w-[50%] flex flex-col gap-2 md:px-10 md:mt-0 mt-10 items-center'>
      <div className='flex flex-wrap'><h2 className='md:mb-10 mb-4 md:text-4xl sm:text-2xl text-2xl font-semi-bold text-white md:mx-auto' style={{fontFamily:"poppins"}}>Recommended Songs </h2> 
      <div><img src='/images/headphones.png' className=' w-12 '></img></div></div>
      <hr className='w-[80%] border-t border-orange-100 my-2'/>
      {songs.map((song, index) => { return(<div key={index}
       className='w-full flex justify-between shadow-lg hover:bg-gray-100/20 rounded-lg p-4 md:px-8 items-center'>
      <div className='flex gap-10 items-center'> 
        <div className='w-20 shadow'> <img src={song.poster} className='w-25 h-15 object-cover rounded'></img></div>
          <div className='title text-white '>
            <h3 className='text-sm'>{song.title}</h3>
            <p className='text-gray-100 text-sm'>{song.artist}</p>
          </div></div>
<audio src={song.audio} ref={(el)=>(audioRef.current[index]= el)}></audio>

          <button className=' text-white md:text-3xl text-xl pointer' onClick={()=>handlePlayPause(index)}>
           {isPlaying ==index? <i className='ri-pause-line'></i> :
            <i className='ri-play-circle-fill'></i>}
          </button>

        </div>)
      })}

    </div>
  )
}

export default MoodSongs
