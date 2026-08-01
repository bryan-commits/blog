'use client'
import './globals.css'
import { useRef, useState } from "react"

export default function Home(){
  const [isPlaying, setIsPlaying]=useState(false)
  const audioRef = useRef(null)
  function handlePlayOrPause() {
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(!isPlaying)
    }else{
      audioRef.current.play()
      setIsPlaying(!isPlaying)
    }
  }
  
  return(
    <div>
      <audio src="Naza__ft._SDM__-_Tout_donner__Clip_Officiel_(256k).mp3" ref={audioRef} controls className="music"></audio>
      {isPlaying ? (
        <p onClick={handlePlayOrPause}>pause</p>
      ) : ( <p onClick={handlePlayOrPause}>play </p> )}    
    </div>
  )
}