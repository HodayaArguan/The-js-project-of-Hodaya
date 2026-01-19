


const med = document.querySelector("#btnAdd3")
med.onclick = mediumLevel;
// const easy=document.querySelector("#btnAdd3")
// easy.onclick=easyLevel;

// מציאת גודל החלון ( עמוד 130 בחוברת- אובייקטים נוספים בJS)
const windowHight = window.innerHeight;
const windowWidth = window.innerWidth;

// גודל אקראי
// 30-100
const randomSize = (minSize, maxSize) => Math.floor(Math.random() * (maxSize - minSize)) + minSize;


// ספירה של מספר הבועות
let count = 0;
// הצגת מספר הבועות על המסך
function numBubbles() {
    count++;
    document.querySelector("#spanNum").innerText = count + ' כוכבי לכת ';
}

//יצירת אלמנט מסוג תמונה
function addNewBubble() {
    const newBobble = document.createElement('img');//יצירת האלמנט
    newBobble.src = "../images/star.png";//ניתוב התמונה
    newBobble.style.height = randomSize(30, 150) + 'px'; //גודל אקראי- ע"י הפונקציה
    numBubbles();

    newBobble.onclick = removeBubble; //הגדרה דרך JS איזו פונקציה תזמן בעת לחיצה

    newBobble.style.position = 'absolute';//מיקום שלא תלוי באלנמטים אחרים- לא תופס מקום בדף
    newBobble.style.top = randomSize(1, windowHight) - 30 + 'px'; //לאבסלוט צריך להגדיר מיקום - מרחק מלמעלה
    newBobble.style.right = randomSize(1, windowWidth) - 30 + 'px';//לאבסלוט צריך להגדיר מיקום - מרחק מהצד

    // הוספת אנימציה
    let aniType = Math.floor(Math.random() * 3) + 1;//אקראי- 1 או 2
    // newBobble.classList.add(aniType===1?"ani1":"ani2") //נתינת הקלאס הראשון או השני
    if (aniType === 1)
        newBobble.classList.add("ani1");
    else
        if (aniType === 2)
            newBobble.classList.add("ani2");
        else
            newBobble.classList.add("ani3");
    //נתינת הקלאס הראשון או השני
    document.body.append(newBobble);

}

// //במשחק ברמה הבינונית על השחקן לפוצץ 50 כוכבים תוך 2.5 דקות
// //ממוצע של 3 שניות לכוכב
let gameTimer = null; 
let my_timer2 = setTimeout(() => {
    endGame();
}, 150000)
let timerInterval = null; 

function mediumLevel() {
    restart(); // איפוס

    const arr = Array.from({ length: 25 });
    arr.forEach((_, index) => addNewBubble(index));

    // הפעלת טיימר בסיום משחק 
    gameTimer = setTimeout(() => {
        endGame();
    }, 60000);

    //  טיימר חזותי
    if (timerInterval !== null) {
        clearInterval(timerInterval); // ניקוי הטיימר קודם
    }

    let totalTime = 60; // 1 דקות
    const timerDisplay = document.getElementById("timer");

    function updateTimerDisplay() {
        const minutes = Math.floor(totalTime / 60);
        const seconds = totalTime % 60;
        timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    updateTimerDisplay(); // הצגה ראשונית

    timerInterval = setInterval(() => {
        totalTime--;
        updateTimerDisplay();

        if (totalTime <= 0) {
            clearInterval(timerInterval);
        }
    }, 1000);
    document.body.style.overflow = "hidden";
}
// בעת לחיצה עלי- ימחק


function removeBubble() {
    this.remove(); //פונקציה שמסירה את האלנמט שעליו מופעלת הפונקציה
    count--;//הורדת מיספר הבועות בדף
    if (count === 0)
        endGame();
    cnt++;//ספירה של מספר הבועות שפוצצו
    document.querySelector("#spanNum").innerText = count + ' כוכבי לכת ';
}

// משתנים גלובליים
let cnt = 0; // ספירה של כמות הנקודות הנצברת
let lines = 0;
let level = 1; // רמת השחקן

// פונקציית סיום המשחק
function endGame() {
    // הצגת כל הנתונים בתיבה
    document.getElementById("scoreDisplay").innerText = cnt;
    document.getElementById("linesDisplay").innerText = lines;
    document.getElementById("levelDisplay").innerText = level;

    // בדיקת שיא ועדכון
    const bestScore_easy = parseInt(localStorage.getItem("bestScore_easy")) || 0;
    if (cnt > bestScore_easy) {
        localStorage.setItem("bestScore_easy", cnt);
    }
    document.getElementById("gameOverBox").style.display = "block";
    document.getElementById("backdrop").style.display = "block";
    document.getElementById("timer").textContent = "";

    // מניעת גלילה ברקע
    document.body.style.overflow = "hidden";
    showBestScore();
}

// פונקציית התחלה מחדש
function restart() {
    
    // 1. הסתרת תיבת הסיום והרקע
    closeGameOver();

    // 2. איפוס כל המונים
    cnt = 0;
    lines = 0;
    level = 1;
    count = 0;
    // 3. עדכון הטקסט במסך
    document.querySelector("#spanNum").innerText = "0 כוכבי לכת";

    // 4. מוחק את כל האובייקטים שנשארו על גבי המסך
    const allPlanets = document.querySelectorAll("img");
    allPlanets.forEach(planet => planet.remove());
    if (gameTimer !== null) {
        clearTimeout(gameTimer);
        gameTimer = null;
    }
    document.getElementById("timer").textContent = "";

}
function showBestScore() {
    const best = localStorage.getItem("bestScore_easy") || 0;
    document.getElementById("bestScoreDisplay").innerText = best;
}
function goHome() {

    window.location.href = "../html/home";
}

//פונקציה לסגירת התיבה של סיים משחק
function closeGameOver() {
    document.getElementById("gameOverBox").style.display = "none";
    document.getElementById("backdrop").style.display = "none";
    document.body.style.overflow = "auto";
}

// הוספת כוכב לכת 
function addPlanet() {
    cnt++; // הגדלת המונה
    document.querySelector("#spanNum").innerText = cnt + " כוכבי לכת";

}

// סגירת התיבה עם מקש ESC
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeGameOver();
    }
});

// סגירת התיבה בלחיצה על הרקע המטושטש
document.getElementById('backdrop').addEventListener('click', closeGameOver);
let totalTime = 60; // 3 דקות = 180 שניות
const timerDisplay = document.getElementById("timer");

// עדכון ראשוני
updateTimerDisplay();



// פונקציה לעדכון תצוגת הטיימר
function updateTimerDisplay() {
    const minutes = Math.floor(totalTime / 60);
    const seconds = totalTime % 60;
    timerDisplay.innerHTML = `⏰ ${minutes}:${seconds.toString().padStart(2, '0')}`;
}
//פונקציה לאיפוס שיא
function resetBest() {
    localStorage.removeItem("bestScore_easy");
    showBestScore();
}