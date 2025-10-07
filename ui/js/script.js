const tapEl = document.querySelector('.game-display-main-tap');
const walletEl = document.querySelector('#wallet');
const levelBarEl = document.querySelector('.level-bar-percent');
const coinsToLvlUpEl = document.querySelector('#coins-to-lvl-up')
const earnPerHour = document.querySelector('#earn-per-hour')
const ernPerTap = document.querySelector('#earn-per-tap')
const energiId = document.querySelector('#energy');
const rankId = document.querySelector('#rank-id');
const rankLvl = document.querySelector('#rank-lvl');
const skinImg = document.querySelector('#hamster-lvl-skin')
//Создаем переменную без значения;

let frameId; 
let intervalId;


let data = {
    coin_per_tap:1,
    level:0,
    wallet:0,
    rank:{
        i:0,
        ranks:['Bronze','Silver','Gold','Platinum','Diamond','Epic','Legendary','Master','Grandmaster','Lord']},
        skins:[
            './ui/assets/image 1.png',
            './ui/assets/level_2.png',
            './ui/assets/level_3.png',
            './ui/assets/level_4.png',
            './ui/assets/level_5.png',
            './ui/assets/level_6.png',
        ],
    coin_per_sec:1  ,
    energy:1000
};
function energyRecovery(){
    setInterval(()=>{
        if(data.energy<1000){
            data.energy++;
            energiId.innerHTML = data.energy;
        }
    },1000)
}


function createCoinUi(e){
    let x = e.clientX / 5; 
    let y = e.clientY / 5;
    

    console.log(e)
    let img = document.createElement('img'); // Создаем тег IMG 
    img.src = './ui/assets/image 2.png'; // указываем путь до изображения
 
    img.classList.add('design-coin'); // Добавляем класс
   

    img.style.left = x + 'px';
    img.style.top = y + 'px';


    tapEl.appendChild(img);
    
    let timeout = setTimeout(()=>{
        img.remove();
    },1950)
}


function  earnCoinPerSec(){
   
    intervalId = setInterval(()=>{
               data.wallet += data.coin_per_sec;
               walletEl.innerHTML=data.wallet;
    },1000)
      
 
}


function levelUp(){
    if(data.level>=100){
        data.level = 0;
        data.rank.i++;
        data.coin_per_tap++;
        rankId.innerHTML = data.rank.ranks[data.rank.i]
        rankLvl.innerHTML = data.rank.i + 1 ;
        skinImg.src = data.skins[data.rank.i]
    }
    else{
        data.level++;
    }

    levelBarEl.style.width  =  data.level + '%';
}


function handleTap(e){ 
     createCoinUi(e);
     levelUp()
     data.wallet += data.coin_per_tap;
     data.energy -=1;
     energiId.innerHTML = data.energy;
     
     //Прибавляем к кошельку 1 монету += добавить к текущему значению
     walletEl.innerHTML=data.wallet;   //Обновляем значение кошелька
}


function update(){
    if(!intervalId){
        earnCoinPerSec()
        energyRecovery()
        console.log('Start')
    };
}

function renderGame(){
  
    update();
    frameId = requestAnimationFrame(renderGame);
    
}




tapEl.addEventListener('click',(e)=>{
   // объект event - это объект события
   handleTap(e);

})





//Запуск рендера
renderGame();