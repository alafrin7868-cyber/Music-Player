const songs = [
    {
        title: "Dream Music",
        artist: "SoundHelix",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Relaxing Music",
        artist: "SoundHelix",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Happy Music",
        artist: "SoundHelix",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    }
];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

let songIndex = 0;

// Load Song
function loadSong(index) {
    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;

    audio.src = songs[index].src;

    updatePlaylist();
}

// Play Song
function playSong() {
    audio.play()
        .then(() => {
            playBtn.textContent = "⏸";
        })
        .catch(error => {
            console.log("Unable to play audio:", error);
        });
}

// Pause Song
function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
}

// Play and Pause
playBtn.addEventListener("click", () => {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
});

// Next Song
function nextSong() {
    songIndex++;

    if (songIndex >= songs.length) {
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();
}

// Previous Song
function prevSong() {
    songIndex--;

    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }

    loadSong(songIndex);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Update Progress Bar
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        const percent =
            (audio.currentTime / audio.duration) * 100;

        progress.value = percent;

        currentTime.textContent =
            formatTime(audio.currentTime);
    }
});

// Format Time
function formatTime(time) {
    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);

    return minutes + ":" + String(seconds).padStart(2, "0");
}

// Display Duration
audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

// Seek Song
progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

// Volume Control
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

// Playlist
function updatePlaylist() {
    playlist.innerHTML = "";

    songs.forEach((song, index) => {
        const li = document.createElement("li");

        li.textContent = song.title;

        if (index === songIndex) {
            li.classList.add("active");
        }

        li.addEventListener("click", () => {
            songIndex = index;
            loadSong(songIndex);
            playSong();
        });

        playlist.appendChild(li);
    });
}

// Autoplay Next Song
audio.addEventListener("ended", () => {
    nextSong();
});

// Initial Song
loadSong(songIndex);