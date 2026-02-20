
let main = document.querySelector('.main-section')
let btn = document.querySelectorAll('.btn')
let buttons = document.querySelector('.buttons')
let text = document.getElementById('text')
let health = document.querySelector('.health')
let character = document.querySelector('.img')
let timeOut = document.getElementById('Timing')
let princes = document.getElementById('princes')
let warior = document.getElementById('warior')
let choices = document.querySelector('.choices')

let dialog = [
    "<p>Help… I'm Princess Ryena! A dark shadow took me, and only you can bring me back! <span id='nextBtn'>Next</span></p>",
    "<p>To save me, you must solve puzzles and answer the questions <span id='nextBtn'>Next</span></p>"
];
// --- Levels with choices ---
let levels = [
    { 
        question: "A dragon has 100 HP. You deal 25 damage. How much HP left?",
        choices: ["50", "75", "25"],
        answer: "75"
    },
    { 
        question: "You take 15 damage from a trap. Current HP: 60. New HP?",
        choices: ["40", "45", "50"],
        answer: "45"
    },
    { 
        question: "A boss has 200 HP. You hit for 45 and 35 damage consecutively. Remaining HP?",
        choices: ["120", "130", "110"],
        answer: "120"
    },
    { 
        question: "An enemy deals 60 damage. You have 50 HP. How much HP left?",
        choices: ["0", "10", "50"],
        answer: "0"
    }
]

let dialog2 = [
"<p>Greetings, brave one. I am the warrior chosen to rescue Princess Ryena from the cursed castle. ⚔️ <span id='nextBtn'>Next</span></p>",
"<p>But I cannot do this alone… I need your mind and your courage. Listen carefully to the rules. <span id='nextBtn'>Next</span></p>",
"<p><strong>Rule I:</strong> Answer each question wisely. A correct answer moves us closer to the princess. <span id='nextBtn'>Next</span></p>",
"<p><strong>Rule II:</strong> A wrong answer will cost us health. If our strength reaches zero… the quest ends. <span id='nextBtn'>Next</span></p>",
"<p><strong>Rule III:</strong> Time is limited. Think quickly, for the darkness does not wait. <span id='nextBtn'>Next</span></p>",
"<p>Now… you are ready to face the shadows  ⚔️🔥 <span id='nextBtn'>Next</span></p>"
];

let point = 3
delay = 500
let i = 0
let heartCount = 3
function heal() {
    health.innerHTML = ""
    for (let j = 0; j < heartCount; j++) {
        let heart = document.createElement('img')
        heart.src = "img/heart.png"
        heart.className = 'heart'
        health.appendChild(heart)
    }
}
heal()


buttons.style.display = 'none'

 t = 0
  function nextLine(){
      if (t < dialog.length) {
        text.innerHTML = dialog[t];
        t++;
      
       let nextbtn = document.getElementById('nextBtn')
      if(nextbtn){
         nextbtn.onclick = nextLine
      }   
      }else {
          text.innerHTML = '<p id="text"> are you ready ? </p>'
          buttons.style.display = 'block'
      }

     
  }
  nextLine()
  





let play = btn[0].onclick = function(){
    buttons.innerHTML = ''

     //loading
     let interval = setInterval(() => {
        princes.style.display = 'none'
        main.style.backgroundImage = 'url("img/pixel art GIF.gif")'
      text.textContent = 'be ready' + '.'.repeat(i + 1)
      i++
      if(i >= point) i = 0
    } ,delay)
     setTimeout (()=>{
    clearInterval(interval)
       warior.style.display = 'flex'
       main.style.backgroundImage = 'url("img/download (9).jfif")'
       main.style.backgroundPosition = 'center'

       //show rules to the player
       let t2 = 0 
       function rules(){
        if(t2 < dialog2.length){
            text.innerHTML = dialog2[t2]
            t2 ++
             let nextbtn = document.getElementById('nextBtn')
            if(nextbtn){
                nextbtn.onclick = rules
            }
        } else {
            nextLevels()
            
        }
    
       }
       rules()

       //move on the gameplay
    
     

    },5000)

}  
    

btn[1].onclick = function(){
    text.textContent = 'maybe next time'
}

   let l = 0
   function nextLevels(){
          if(l < levels.length){
            text.innerHTML = levels[l].question
            condition()
              //set timing
       timeOut.innerHTML = '60'
        function countDown(){
          timeOut.textContent -= 1
         if (timeOut.innerHTML === '0'){
          clearInterval(counter)
            console.log('time is over')
           
            
          if(heartCount > 0){
            heartCount --
            health.removeChild(health.lastElementChild)
           }
          }  else {
             
          }

       }
       let counter = setInterval(countDown, 1000)
           
          } else {
            console.log('you saved the princes')
            choices.innerHTML = ""
            text.textContent = 'You saved the princes'
          }
       }

//win and lose condition
let choice = document.querySelectorAll('.choice')
function condition(){
    
    choice.forEach(function(item, index){
        item.textContent = levels[l].choices[index]


        item.onclick = function(){
    if(item.textContent === levels[l].answer){
        console.log('you win')
        l++
         nextLevels()
    }  else {
        console.log('you lose')
        if(health.lastElementChild){
            health.removeChild(health.lastElementChild)
        }  else {
            console.log('game over')
            text.textContent = 'game over'
        }
    }
    
}
    })
}

