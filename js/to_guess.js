

        let currentWord = "";
        let hint = "";
        let guessedLetters = [];
        let attemptsLeft = 0;
        let score = 0;
        let timeLeft = 60;
        let timerInterval;
        let countGuessed = 0;
        let highScore;

        const words = new Map([
            ['מסילה','משהו שמוביל'],
            ['שקט', 'כאשר הכל עוצר'],
            ['קרן', 'יוצאת מנקודה מסוימת ושולחת הלאה'],
            ['גלגל', 'עגול'],
            ['קיר', 'עוצר תנועה'],
            ['צל', 'נצמד אליך'],
            ['דף', 'מכיל גזע עץ'],
            ['חור', 'חסר במשהוא'],
            ['קירור', 'שינוי מצב'],
            ['קצה', 'לא במרכז'],
            ['סלע', 'לא משתנה מהר'],
            ['רשת', 'צירוץ של דבר שחוזר על עצמו'],
            ['חוט', 'קו שאיננו מצויר'],
            ['נוזל', 'משתנה בקלות'],
            ['גוש', 'לא מפורק'],
            ['סימן', 'מצביע על משהוא'],
            ['תנועה', 'לא עומד במקום'],
            ['חריץ', 'דק ועמוק'],
            ['חלון', 'מעבר כלשהוא'],
            ['מסך', 'מסתיר ומציג'],
            ['שלד', 'תומך מבפנים ומהוה בסיס'],
            ['משקל', 'יש לו ערך'],
            ['עוגן', 'עוצר תזוזה'],
            ['כיוון', 'שייך לתנועה'],
            ['סימון', 'אומר לי משהוא'],
            ['מדף', 'לא נמצא על הריצפה'],
            ['מעבר', 'שינוי מקום'],
            ['נקיק', 'ריק בפנים'],
            ['צינור', 'עובר דרכו משהוא'],
            ['כלי', 'לא המטרה עצמה'],
            ['קצב', 'חוזר שוב'],
            ['חומר', 'לא ריק'],
            ['צורה', 'לא תמיד קבועה'],
            ['קפיצה', 'תזוזה חדה'],
            ['גבול', 'סוף שטח'],
            ['נקודה', 'קטנה מאד']
        ]);

        function startTimer() {
            if (timerInterval) {
                clearInterval(timerInterval);
            }
            timerInterval = setInterval(() => {
                timeLeft--;
                const timerElement = document.getElementById('timer');
                if (timerElement) {
                    timerElement.textContent = `זמן נותר: ${timeLeft} שניות`;
                }
                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    endGame();
                }
            }, 1000);
        }

        const keysArr = Array.from(words.keys());

        function renderBoxes(currentWord) {
            const container = document.getElementById('box_container');
            container.innerHTML = "";
            for (let i = 0; i < currentWord.length; i++) {
                const newDiv = document.createElement('div');
                newDiv.classList.add('box');
                newDiv.setAttribute('data-index', i);
                container.appendChild(newDiv);
            }
        }

        const letter = ['א','ב','ג','ד','ה','ו','ז','ח','ט','י','כ','ך','ל','מ','ם','נ','ן','ס','ע','פ','ף','צ','ץ','ק','ר','ש','ת'];

        function renderKeyboard() {
            const keyBoard = document.getElementById("keyboard");
            keyBoard.innerHTML = "";
            letter.forEach(letter => {
                let key = document.createElement("div");
                key.classList.add("key");
                key.textContent = letter;
                key.onclick = () => {
                    if (!key.disabled) {
                        handleLetterClick(key.textContent);
                        key.disabled = true;
                        key.style.pointerEvents = 'none';
                    }
                };
                keyBoard.appendChild(key);
            });
        }

        function revealLetterInBoxes(letter) {
            for (let i = 0; i < currentWord.length; i++) {
                if (currentWord[i] == letter) {
                    const box = document.querySelector(`#box_container > div[data-index="${i}"]`);
                    if (box) {
                        box.textContent = letter;
                        box.style.background = 'linear-gradient(135deg, #4facfe, #00f2fe)';
                        box.style.color = 'white';
                        box.style.transform = 'scale(1.1)';
                        setTimeout(() => {
                            box.style.transform = 'scale(1)';
                        }, 200);
                    }
                }
            }
        }

        function handleLetterClick(letter) {
            if (!(guessedLetters.includes(letter))) {
                guessedLetters.push(letter);
                if (currentWord.includes(letter)) {
                    revealLetterInBoxes(letter);
                    countGuessed++;
                    // המתן קצת כדי שהאנימציה של הריבועים תסתיים לפני בדיקת הסטטוס
                    setTimeout(() => {
                        updateBar();
                        statuse();
                    }, 300);
                } else {
                    attemptsLeft--;
                    updateBar();
                    statuse();
                }
            }
        }

        function statuse() {
            const uniqueLetters = [...new Set(currentWord.split(''))];
            const allGuessed = uniqueLetters.every(letter => guessedLetters.includes(letter));

            if (allGuessed) {
                score++;
                showModal("😄", "מעולה! ניצחת בסיבוב הנוכחי!");
                setTimeout(() => {
                    closeModal();
                    newGame();
                }, 2000);
            } else if (attemptsLeft === 0) {
                showModal("😔", "לא נורא, נסה שוב בסיבוב הבא!");
                setTimeout(() => {
                    closeModal();
                    newGame();
                }, 2000);
            }
        }

        function showModal(emoji, text) {
            document.getElementById('modal-emoji').textContent = emoji;
            document.getElementById('modal-text').textContent = text;
            document.getElementById('modal').style.display = 'flex';
        }

        function closeModal() {
            document.getElementById('modal').style.display = 'none';
        }

        function endGame() {
            clearInterval(timerInterval);
            let current = parseInt(localStorage.getItem("theHight") || "0", 10);
            if (score > current) {
                localStorage.setItem("theHight", score);
            }
            showEndScreen();
        }

        function showEndScreen() {
            document.body.innerHTML = `
                <div class="end-screen">
                    <div class="mountains">
                        <div class="mountain"></div>
                        <div class="mountain"></div>
                        <div class="mountain"></div>
                    </div>
                    <h1 class="end-title">🎉 המשחק נגמר! 🎉</h1>
                    <div class="end-stats">
                        <div class="end-stat">⭐ ניקוד סופי: ${score}</div>
                        <div class="end-stat">🏆 שיא אישי: ${localStorage.getItem("theHight") || 0}</div>
                    </div>
                    <button class="restart-btn" onclick="location.reload()">🔄 התחל מחדש</button>
                </div>
            `;
        }

        function resetKeyboard() {
            const keys = document.querySelectorAll("#keyboard .key");
            keys.forEach(key => {
                key.disabled = false;
                key.style.pointerEvents = 'auto';
                key.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
            });
        }

        function startNewGame() {
            if (keysArr.length === 0) {
                endGame();
                return;
            }
            
            startTimer();
            let index = Math.floor(Math.random() * keysArr.length);
            currentWord = keysArr[index];
            keysArr.splice(index, 1);
            hint = words.get(currentWord);
            renderBoxes(currentWord);
            resetKeyboard();
            attemptsLeft = currentWord.length;
            updateBar();
            guessedLetters = [];
            document.querySelector(".to_getting_hint").innerHTML = "";
        }

        // הצגת רמז
        document.querySelector(".for_hint").onclick = () => {
            document.querySelector(".to_getting_hint").innerHTML = hint;
        };

        function newGame() {
            if (!timerInterval) startTimer();
            startNewGame();
        }

        function updateBar() {
            document.getElementById("attempts_display").textContent = `ניחושים שנותרו: ${attemptsLeft}`;
            document.getElementById("display_score").textContent = `נקודות: ${score}`;
        }

        document.querySelector(".newGame").onclick = () => {
            newGame();
        };

        // אתחול המקלדת
        renderKeyboard();
    
