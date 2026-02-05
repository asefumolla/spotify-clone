import bell_icon from './bell.png'
import home_icon from './home.png'
import like_icon from './like.png'
import loop_icon from './loop.png'
import mic_icon from './mic.png'
import next_icon from './next.png'
import play_icon from './play.png'
import pause_icon from './pause.png'
import plays_icon from './plays.png'
import prev_icon from './prev.png'
import shuffle_icon from './shuffle.png'
import speaker_icon from './speaker.png'
import stack_icon from './stack.png'
import zoom_icon from './zoom.png'
import plus_icon from './plus.png'
import arrow_icon from './arrow.png'
import mini_player_icon from './mini-player.png'
import queue_icon from './queue.png'
import volume_icon from './volume.png'
import arrow_right from './right_arrow.png'
import arrow_left from './left_arrow.png'
import spotify_logo from './spotify_logo.png'
import clock_icon from './clock_icon.png'
import img1 from './img1.jpg'
import img2 from './img2.jpg'
import img3 from './img3.jpg'
import img4 from './img4.jpg'
import img5 from './img5.jpg'
import img6 from './img6.jpg'
import img7 from './img7.jpg'
import img8 from './img8.jpg'
import song1 from  './song1.mp3'
import song2 from  './song2.mp3'
import song3 from  './song3.mp3'


export const assets = {
    bell_icon,
    home_icon,
    like_icon,
    loop_icon,
    mic_icon,
    next_icon,
    play_icon,
    plays_icon,
    prev_icon,
    shuffle_icon,
    speaker_icon,
    stack_icon,
    zoom_icon,
    plus_icon,
    arrow_icon,
    mini_player_icon,
    volume_icon,
    queue_icon,
    pause_icon,
    arrow_left,
    arrow_right,
    spotify_logo,
    clock_icon
    ,
    search_icon: zoom_icon,
}

export const albumsData = [
    {   
        id: 0,
        name: "Top 50 Global",
        image: img8,
        desc: "Your weekly update of the most played tracks",
        bgColor: "#2a4365"
    },
    {   
        id: 1,
        name: "Top 50 India",
        image: img7,
        desc: "Your weekly update of the most played tracks",
        bgColor: "#22543d"
    },
    {   
        id: 2,
        name: "Trending India",
        image: img6,
        desc: "Your weekly update of the most played tracks",
        bgColor: "#742a2a"
    },
    {   
        id: 3,
        name: "Trending Global",
        image: img5, 
        desc: "Your weekly update of the most played tracks",
        bgColor: "#44337a"
    },
    {   
        id: 4,
        name: "Mega Hits",
        image: img1,
        desc: "Your weekly update of the most played tracks",
        bgColor: "#234e52"
    },
    {   
        id: 5,
        name: "Happy Favorites",
        image:img2, 
        desc: "Your weekly update of the most played tracks",
        bgColor: "#744210"
    }
]


export const songsData = [
    {
        id:0,
        name: "Song One",
        image: img1,
        file:song1,
        desc:"Put a smile on your face with these happy tunes",
        duration:"3:00"
    },
    {
        id:1,
        name: "Song Two",
        image: img2,
        file:song2,
        desc:"Put a smile on your face with these happy tunes",
        duration:"2:20"
    },
    {
        id:2,
        name: "Song Three",
        image: img3,
        file:song3,
        desc:"Put a smile on your face with these happy tunes",
        duration:"2:32"
    },
    {
        id:3,
        name: "Song Four",
        image: img4,
        file:song1,
        desc:"Put a smile on your face with these happy tunes",
        duration:"2:50"
    },
    {
        id:4,
        name: "asedf",
        image: img5,
        file:song2,
        desc:"Put a smile on your face with these happy tunes",
        duration:"3:10"
    },
    {
        id:5,
        name: "Song Six",
        image: img4    ,
        file:song3,
        desc:"Put a smile on your face with these happy tunes",
        duration:"2:45"
    },
    {
        id:6,
        name: "Song Seven",
        image: img7,
        file:song1,
        desc:"Put a smile on your face with these happy tunes",
        duration:"2:18"
    },
    {
        id:7,
        name: "Song Eight",
        image: img2,
        file:song2,
        desc:"Put a smile on your face with these happy tunes",
        duration:"2:35"
    }
]
 export const podcastData = [
    {
      id: 100,
      name: "Tech Talks Daily",
      host: "Neil C. Hughes",
      desc: "Latest tech news and interviews",
      episodes: 1850,
      type: "podcast"
    },
    {
      id: 101,
      name: "The Daily Show",
      host: "Trevor Noah",
      desc: "News and comedy podcast",
      episodes: 1200,
      type: "podcast"
    },
    {
      id: 102,
      name: "Science Vs",
      host: "Wendy Zukerman",
      desc: "Science facts vs fiction",
      episodes: 250,
      type: "podcast"
    },
    {
      id: 103,
      name: "Business Wars",
      host: "David Brown",
      desc: "Business rivalries and stories",
      episodes: 400,
      type: "podcast"
    },
    {
      id: 104,
      name: "StartUp Podcast",
      host: "Alex Blumberg",
      desc: "Startup stories and lessons",
      episodes: 300,
      type: "podcast"
    }
  ] 
 