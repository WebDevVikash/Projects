console.log("Now its time to write JS")
// let currentSong = new Audio();

async function getsongs(){
    
    let a = await fetch("http://127.0.0.1:5500/songs/")
    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    let songs = []
    for (let index = 0; index < as.length; index++){
        const element = as[index];
        if(element.href.endsWith(".mp3")){
            // songs.push(decodeURIComponent(element.href.split("/songs/")[1]))
            songs.push(element)
        }
    }
    return songs
}

const playmusic = (track) =>{
    // let audio = new Audio("/songs/" + (track))
    currentSong.src = "songs/" +  track
    currentSong.play();
}

async function main() {

//Get the list of songs// 
    let songs = await getsongs()
    console.log(songs)

//    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0]
// for (const song of songs) {
//     songUL.innerHTML = songUL.innerHTML + `<li>
//     <img class="invert" src="music.svg" alt="">
//                 <div class="info">
//                       <div> </div>
//                 </div>
//                 <img class="invert" src="play.svg" alt="">
//                   ${song.replaceAll("%20", " ")} 
//     </li>`
// }
// //Attach an event listener to each song
// Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e =>{
//     e.addEventListener("click", element =>{
//     console.log(e.querySelector(".info").firstElementChild.innerHTML)
//     playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
//     })

// })

var audio = new Audio(songs[0])
audio.play()




}

main()