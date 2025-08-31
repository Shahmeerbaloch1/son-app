import { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipForward, SkipBack } from "lucide-react";
import { Avatar, List, ListItem, ListItemPrefix, Typography } from "@material-tailwind/react";
import Osathi from '../assets/IMG/osathi.mp3'
import Jotum from '../assets/IMG/jotum.mp3'
import Husn from '../assets/IMG/husn.mp3'
import Apna from '../assets/IMG/apna.mp3'
import Jeene from '../assets/IMG/jeene.mp3'
import Khani from '../assets/IMG/khani.mp3'

const songs = [
  { title: "O Sathi", src: Osathi, image: "https://www.makemykaraoke.com/images/detailed/46/Baaghi-2-O-Saathi_443x-sg.jpg" },
  { title: "Jho Tum Mere Ho", src: Jotum, image: "https://i.scdn.co/image/ab67616d0000b27372a77d038887cdc425f5ee55" },
  { title: "Husn", src:Husn , image: "https://i.scdn.co/image/ab67616d0000b2730d3449f333a83a25feb423f8" },
  { title: "Apna Bana Le", src: Apna , image: "https://c.saavncdn.com/815/Bhediya-Hindi-2023-20230927155213-500x500.jpg" },
  { title: "Jeene Laga Hon", src: Jeene , image: "https://i.scdn.co/image/ab67616d0000b273cab73e6ac9bf4bf3c6931570" },
  { title: "Khani Meri", src: Khani , image: "https://c.saavncdn.com/370/Kahani-Meri-Hindi-2024-20240403003113-500x500.jpg" },
];

export default function Music() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(new Audio(songs[currentSongIndex].src));

  useEffect(() => {
    const audio = audioRef.current;
    audio.src = songs[currentSongIndex].src;
    if (isPlaying) {
      audio.play();
    }
  }, [currentSongIndex, isPlaying]);

  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
  };

  useEffect(() => {
    const audio = audioRef.current;
    const updateProgress = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    audio.addEventListener("timeupdate", updateProgress);
    return () => audio.removeEventListener("timeupdate", updateProgress);
  }, []);

  return (
    <div className="p-4 shadow-2xl border border-gray-700 rounded-lg w-[300px]  mx-auto">
      <img src={songs[currentSongIndex].image} alt={songs[currentSongIndex].title} className="w-[100%] h-[250px] object-cover rounded-lg" />
      <h2 className="text-lg font-bold mt-2">{songs[currentSongIndex].title}</h2>
      <input
        type="range"
        value={progress}
        max="100"
        onChange={(e) => {
          const audio = audioRef.current;
          if (audio.duration && !isNaN(audio.duration)) {
            const newTime = (e.target.value / 100) * audio.duration;
            audio.currentTime = newTime;
            setProgress(e.target.value);
          }
        }}
        className="w-full my-2"
      />
      <div className="flex justify-center gap-4 mt-2">
        <button onClick={prevSong}><SkipBack size={24} /></button>
        <button onClick={togglePlayPause}>{isPlaying ? <Pause size={24} /> : <Play size={24} />}</button>
        <button onClick={nextSong}><SkipForward size={24} /></button>
      </div>
      <div>
   
      <List>
        <ListItem>
          <ListItemPrefix>
            <Avatar variant="square" alt="candice" src="https://i.scdn.co/image/ab67616d0000b27372a77d038887cdc425f5ee55" />
          </ListItemPrefix>
          <div>
            <Typography variant="h6" color="blue-gray">
            Jho Tum Mere Ho
            </Typography>
            <Typography variant="small" color="gray" className="font-normal">
             Anuv Jain
            </Typography>
          </div>
        </ListItem>
        <ListItem>
          <ListItemPrefix>
            <Avatar variant="square" alt="alexander" src="https://i.scdn.co/image/ab67616d0000b2730d3449f333a83a25feb423f8" />
          </ListItemPrefix>
          <div>
            <Typography variant="h6" color="blue-gray">
              Husn
            </Typography>
            <Typography variant="small" color="gray" className="font-normal">
             Anuv Jain
            </Typography>
          </div>
        </ListItem>
        <ListItem>
          <ListItemPrefix>
            <Avatar variant="square" alt="emma" src="https://c.saavncdn.com/815/Bhediya-Hindi-2023-20230927155213-500x500.jpg" />
          </ListItemPrefix>
          <div>
            <Typography variant="h6" color="blue-gray">
            Apna Bana Le
            </Typography>
            <Typography variant="small" color="gray" className="font-normal">
             Arjit Singh
            </Typography>
          </div>
        </ListItem>
        <ListItem>
          <ListItemPrefix>
            <Avatar variant="square" alt="emma" src="https://i.scdn.co/image/ab67616d0000b273cab73e6ac9bf4bf3c6931570" />
          </ListItemPrefix>
          <div>
            <Typography variant="h6" color="blue-gray">
            Jeene Laga Hon
            </Typography>
            <Typography variant="small" color="gray" className="font-normal">
            Atif Aslam
            </Typography>
          </div>
        </ListItem>
        <ListItem>
          <ListItemPrefix>
            <Avatar variant="square" alt="emma" src="https://c.saavncdn.com/370/Kahani-Meri-Hindi-2024-20240403003113-500x500.jpg" />
          </ListItemPrefix>
          <div>
            <Typography variant="h6" color="blue-gray">
           Khani Meri
            </Typography>
            <Typography variant="small" color="gray" className="font-normal">
             Khaifi Khalil
            </Typography>
          </div>
        </ListItem>
      </List>
    
      </div>
    </div>
  );
}
