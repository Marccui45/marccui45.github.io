const singers = document.querySelectorAll(".singer");

const lyricText = document.getElementById("lyric-text");
const singerRow = document.getElementById("singer-row"); 

const audio = document.getElementById("audio");

const langBtn = document.getElementById("lang-btn");
const startBtn = document.getElementById("start-btn");
const resBtn = document.getElementById("res-btn");
const backBtn = document.getElementById("back-btn");

const frontPage = document.getElementById("front-page");
const gamePage = document.getElementById("game-page");
const overlay = document.getElementById("overlay");

const lyrics = [
  { time: 0, text:"Instrumental", singer: 101},
  { time: 4.86, text: "Yes the wind blows a little bit colder,\n and we're all getting older,", singer: 2 },
  { time: 10.04, text: "And the clouds are moving on with every Autumn breeze", singer: 2 },
  { time: 15.58, text: "Peter Pumpkin just became fertilizer", singer: 2 },
  { time: 17.95, text: "And my leaf's a little sadder and wiser", singer: 3 },
  { time: 20.80, text: "That's why I rely on certain certainties", singer: 2 },
  { time: 25.93, text: "Yes, some things never change,\n like the feel of your hand in mine", singer: 2 },
  { time: 31.91, text: "Some things stay the same,", singer: 2 },
  { time: 34.56, text: "like how we get along just fine", singer: 23 },
  { time: 37.00, text: "Like an old stone wall that'll never fall,\n some things are always true", singer: 2 },
  { time: 43.97, text: "Some things never change, like how I'm holding on tight to you", singer: 2 },
  { time: 54.57, text: "The leaves are already falling,\n Sven, it feels like the future is calling!", singer: 4 },
  { time: 59.70, text: "Are you telling me tonight you're gonna get down on one knee?", singer: 5 },
  { time: 65.10, text: "Yeah, but I'm really bad at planning these things out", singer: 4 },
  { time: 67.82, text: "Like candlelight and pulling of rings out", singer: 4 },
  { time: 70.56, text: "Maybe you should leave all the romantic stuff to me", singer: 5 },
  { time: 75.26, text: "Yeah, some things never change,\n like the love that I feel for her", singer: 4 },
  { time: 81.28, text: "Some things stay the same,\n like how reindeer's are easier", singer: 4 },
  { time: 86.38, text: "But if I commit and I go for it,\n I'll know what to say and do!\n Right?", singer: 4 },
  { time: 93.30, text: "Some things never change", singer: 5 },
  { time: 96.65, text: "Sven, the pressure is all on you", singer: 4 },
  { time: 101.60, text:"Instrumental", singer: 101},
  { time: 104.34, text: "The winds are restless,\n could that be why I'm hearing this call?", singer: 1 },
  { time: 109.26, text: "Is something coming?\n I'm not sure I want things to change at all", singer: 1 },
  { time: 114.23, text: "These days are precious, can't let them slip away", singer: 1 },
  { time: 120.32, text: "I can't freeze this moment,\n but I can still go out and seize this day!", singer: 1 },
  { time: 129.00, text:"Instrumental", singer: 101},
  {time:  136.68,text:"Ah-ah-ah-ah-ahh-ah......", singer:100},
  { time: 141.92, text: "The wind blows a little bit colder", singer: 100 },
  { time: 144.50, text: "And you all look a little bit older", singer: 3 },
  { time: 147.32, text: "It's time to count our blessings", singer: 2 },
  { time: 148.70, text: "beneath an Autumn sky", singer: 24 },
  { time: 152.30, text: "We'll always live in the kingdom of plenty.\n That stands for the good of the many!", singer: 100 },
  { time: 157.85, text: "And I promise you the flag of Arendelle will always fly!", singer: 1 },
  { time: 162.22, text: "Our flag will always fly", singer: 2 },
  { time: 164.93, text: "Our flag will always fly!", singer: 100 },
  { time: 166.43, text: "Our flag will always fly!", singer: 100 },
  { time: 168.83, text: "Some things never change, turn around and the time has flown", singer: 100 },
  { time: 174.31, text: "Some things stay the same, though the future remains unknown", singer: 100 },
  { time: 179.50, text: "May our good luck last, may our past be past", singer: 100 },
  { time: 182.37, text: "Time's moving fast, it's true", singer: 100 },
  { time: 186.43, text: "Some things never change", singer: 100 },
  { time: 190.10, text: "And I'm holding on tight to you", singer: 2 },
  { time: 193.28, text: "Holding on tight to you", singer: 1 },
  { time: 194.63, text: "Holding on tight to you", singer: 3 },
  { time: 195.89, text: "Holding on tight to you", singer: 4 },
  { time: 202.07, text: "I'm holding on tight to you.", singer: 2 }
];


let lineIndex = 0;


const singerTheme = {
  1: {accent:"#88cff8ff", bg:"#87cafaff"}, // Elsa - blue
  2: {accent:"#7411ca", bg:"#57039cc5"}, // Anna 
  3: {accent:"#8e8c8cff", bg:"#c0c0c0f5"}, // Olaf 
  4: {accent:"#ddbf64ff", bg:"#ddbf64ff"}, // Kristoff
  5: {accent:"#713434f3", bg:"#713434f3"},  // Sven - brown
  23:{accent:"#B483DF", bg:""},  // Anna & Olaf
  24:{accent:"#AA6A9B", bg:""}  // Anna & Kristoff
};



let gameActive = false;
let currentLineAnswered = false;

singers.forEach(s => s.classList.add("normal"));


singers.forEach(singer => {

  singer.addEventListener("click", () => {
    if(!gameActive || currentLineAnswered) return;
    const Answer = Number(singer.dataset.id) + 1;

      const correctSinger = lyrics[lineIndex].singer;
      if (correctSinger > 5) 
        {
          currentLineAnswered = true;
        }
      if(correctSinger === Answer){
        singers.forEach(s => {
          s.classList.remove("active", "normal");
          s.classList.add("dim");
        });
        
        singer.classList.remove("dim");
        singer.classList.add("active");

        currentLineAnswered = true;

        applySingerTheme(correctSinger);

      }

      else{
        gameOver();
      }
    
    
  });
});

let langEng = true;


langBtn.addEventListener("click", (e) => {
  if (langEng){
    document.querySelectorAll(".lang-en").forEach(el => {
    el.classList.add("hidden");
  });
    document.querySelectorAll(".lang-cn").forEach(el => {
    el.classList.remove("hidden");
  });
    startBtn.textContent = "开始！"
  }
  else{
    document.querySelectorAll(".lang-cn").forEach(el => {
    el.classList.add("hidden");
  });
    document.querySelectorAll(".lang-en").forEach(el => {
    el.classList.remove("hidden");
  });
    startBtn.textContent = "Start"
  }
  langEng = !langEng;
});

startBtn.addEventListener("click", (e)=>{
  showGamePage();
}
);

resBtn.addEventListener("click", (e)=>{
  if(!gameActive){
    restartGame();
  }
}
);

backBtn.addEventListener("click", (e)=>{
  if(!gameActive) showFrontPage();

  }
);



let recordIndex = 1;

document.addEventListener("keydown", (e) => {
  // 可选：忽略功能键
  // if (e.key === "Shift" || e.key === "Control" || e.key === "Alt" || e.key === "Meta") return;
  if (e.key === " ") {
    if (recordIndex >= lyrics.length) return;

    const t = audio.currentTime;
    console.log(
      `{ time: ${t.toFixed(2)}, text: "${lyrics[recordIndex].text}", singer: ${lyrics[recordIndex].singer} },`
    );

    recordIndex++;
  }

  if(e.key === "Enter"){
    if(!gameActive) restartGame();
  }

});

function showFrontPage() {
  frontPage.classList.remove("hidden");
  gamePage.classList.add("hidden");
  overlay.classList.add("hidden");
}

function showGamePage(){
  try {
    audio.play();
  } catch (err) {
    console.log("audio.play failed:", err);
  }


  frontPage.classList.add("hidden");
  gamePage.classList.remove("hidden");
  overlay.classList.add("hidden");

  gameActive = true;
  currentLineAnswered = false;
  lineIndex = 0;

  renderLyric();
}


function gameOver(){
  audio.pause(); 
  audio.currentTime = 0;
  resetImage();
  lineIndex = 0;
  gameActive = false;

  overlay.classList.remove("hidden");

}

function restartGame(){

  // reset visuals (all singers dim at start)
  singers.forEach(s => {
    s.classList.remove("active", "normal", "dim");
    s.classList.add("dim");
  });

  showGamePage();
}

function winGame() {
  gameActive = false;
  audio.pause();
  audio.currentTime = 0;
  resetImage();

  lyricText.textContent = `Success!`;
}


function renderLyric() {

  lyricText.textContent = lyrics[lineIndex]?.text ?? "";

  activeCode = lyrics[lineIndex].singer;

  if(activeCode <= 5){
    lyricText.style.color = "#222";
    singerRow.style.background = 
     `linear-gradient(
      to bottom,
      #d8ecf8 0%,
      #b8dff5 80px,
      #9cc9e6 200px,
      #065ea5 200px,
      white 100%
    )`;
  }
  else if(activeCode >= 100){
    lyricText.style.color = "#5aa9e6";
    singerRow.style.background = 
     `linear-gradient(
      to bottom,
    #d8ecf8 0%,
    #b8dff5 80px,
    #9cc9e6 200px,
    #065ea5 200px,
      white 100%
    )`;
  }
  else if(activeCode === 23){
    lyricText.style.color = "#ca7db8ff";
     singerRow.style.background = 
     `linear-gradient(
      to bottom,
    #d8ecf8 0%,
    #b8dff5 80px,
    #9cc9e6 200px,
    #57039cc5 200px,
    #c0c0c0f5 78%,
      white 100%
    )`;
  }
  else if(activeCode === 24){
    lyricText.style.color = "#AA6A9B";
    singerRow.style.background = 
     `linear-gradient(
      to bottom,
    #d8ecf8 0%,
    #b8dff5 80px,
    #9cc9e6 200px,
    #57039cc5 200px,
    #ddbf64ff 78%,
      white 100%
    )`;
  }

}

function applySingerTheme(activeCode){
  color = singerTheme[activeCode].accent;
  lyricText.style.color = color;

  singerRow.style.background =
    `linear-gradient(
      to bottom,
      #d8ecf8 0%,
      #b8dff5 80px,
      #9cc9e6 200px,
      ${singerTheme[activeCode].bg} 200px,
      white 100%
    )`;
}

function resetImage(){
  singers.forEach(s => {
    s.classList.remove("active", "dim");
    s.classList.add("normal");
  });
}


function updateGame() {

  if (!gameActive) return;

  if (lineIndex < lyrics.length - 1) {
    const correctSinger = lyrics[lineIndex].singer;
    if(correctSinger > 5){
      currentLineAnswered = true;
      multipleHighlights(correctSinger);
    }

    const nextLyricTime = lyrics[lineIndex + 1].time;
    if (audio.currentTime >= nextLyricTime) {
      // timeout-gameover
      // if (!currentLineAnswered) {
      //   gameOver();
      //   return;
      // }

      // roll to the next line
      lineIndex++;
      currentLineAnswered = false;
      renderLyric();
      resetImage();
    }
  }
   else {
    if (audio.ended) {
      if (currentLineAnswered) {
        winGame();
      } else {
        gameOver();
      }
    }
  }
}

const ALL_SING = 100;
const REST = 101;


function multipleHighlights(activeCode){

  if(activeCode === ALL_SING){
    singers.forEach(singer => {
    singer.classList.remove("active", "normal", "dim");
    singer.classList.add("active");
    })
  }
  else if(activeCode === REST){
     singers.forEach(singer => {
      singer.classList.remove("active", "normal", "dim");
      singer.classList.add("normal");
    })
  }
  else{
    const singer1 = activeCode % 10;
    const singer2 = Math.floor(activeCode/10);
    singers.forEach(singer => {
      singer.classList.remove("active", "normal", "dim");
      const id = Number(singer.dataset.id) + 1;
      if (id === singer1 || id === singer2){
        singer.classList.add("active");
      }
      else{
        singer.classList.add("dim");
      }
    })
  }

}

showFrontPage();

setInterval(updateGame, 100);
