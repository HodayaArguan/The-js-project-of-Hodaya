
        // פונקציה להצגת טופס
        function showForm(type) {
            document.getElementById('typeUser').classList.add('hidden');
            document.getElementById('login').classList.add('hidden');
            document.getElementById('signup').classList.add('hidden');

            // הפעלת אנימצית קונפטי
            createConfetti();

            setTimeout(() => {
                document.getElementById(type).classList.remove('hidden');
            }, 200);
        }

        // פונקציה ליצירת אנימצית קונפטי
        function createConfetti() {
            const confettiContainer = document.getElementById('confettiContainer');
            const colors = ['#ff69b4', '#40e0d0', '#ff8c00', '#ffd700', '#00ff88', '#ff6b6b', '#4ecdc4'];

            // יצירת 30 חלקיקי קונפטי
            for (let i = 0; i < 30; i++) {
                setTimeout(() => {
                    const confetti = document.createElement('div');
                    confetti.className = 'confetti';
                    confetti.style.left = Math.random() * 100 + '%';
                    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                    confetti.style.animationDelay = Math.random() * 2 + 's';

                    confettiContainer.appendChild(confetti);

                    // הסרת הקונפטי לאחר סיום האנימציה
                    setTimeout(() => {
                        if (confetti.parentNode) {
                            confetti.parentNode.removeChild(confetti);
                        }
                    }, 4000);
                }, i * 100);
            }
        }
        function showTypeSelector() {
            document.getElementById('login').classList.add('hidden');
            document.getElementById('signup').classList.add('hidden');

            setTimeout(() => {
                document.getElementById('typeUser').classList.remove('hidden');
            }, 200);
        }

        // פונקציה שבודקת האם הנתונים קיימים במערכת
        function search(name, passWord) {
            const gamersData = JSON.parse(localStorage.getItem('gemers') || '[]');
            return gamersData.some(element =>
                element.userName === name && element.pass === passWord
            );
        }
        // אתחול localStorage אם לא קיים
        function initializeStorage() {
            if (!localStorage.getItem('gemers')) {
                localStorage.setItem('gemers', JSON.stringify([]));
            }
        }
        // הודעה מעוצבת
        function showMessage(message, isSuccess = true) {
            const messageDiv = document.createElement('div');
            messageDiv.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${isSuccess ? 'linear-gradient(135deg, #4CAF50, #45a049)' : 'linear-gradient(135deg, #ff6b6b, #ee5a5a)'};
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                z-index: 1000;
                box-shadow: 0 5px 20px rgba(0,0,0,0.3);
                animation: slideInRight 0.5s ease;
            `;
            messageDiv.textContent = message;
            document.body.appendChild(messageDiv);

            setTimeout(() => {
                messageDiv.style.animation = 'slideOutRight 0.5s ease';
                setTimeout(() => messageDiv.remove(), 500);
            }, 3000);
        }

        // אתחול
        initializeStorage();
        // טיפול בטופס התחברות
        document.getElementById('loginForm').addEventListener('submit', function (event) {
            event.preventDefault();
            const name = document.getElementById('existUsername').value;
            const pass = document.getElementById('existPassword').value;

            if (search(name, pass)) {
                sessionStorage.setItem('currentUser', name);
                sessionStorage.setItem('currentPass', pass);
                showMessage('התחברות בוצעה בהצלחה! 🎉');
                setTimeout(() => {
                    window.location.href = "html/game_site.html";
                }, 1500);
            } else {
                showMessage('שם המשתמש או הסיסמה שגויים. אנא נסה שוב.', false);
            }
        });

        // טיפול בטופס הרשמה
        document.getElementById('signupForm').addEventListener('submit', function (event) {
            event.preventDefault();
            const name = document.getElementById('newUsername').value;
            const passWord = document.getElementById('newPassword').value;

            if (search(name, passWord)) {
                showMessage('שם המשתמש כבר קיים במערכת', false);
            }
            else {
                let current = {
                    userName: name,
                    pass: passWord
                };
                const arr = JSON.parse(localStorage.getItem('gemers'));
                arr.push(current);
                localStorage.setItem('gemers', JSON.stringify(arr));
                sessionStorage.setItem('currentUser', name);
                sessionStorage.setItem('currentPass', passWord);
                showMessage('ההרשמה בוצעה בהצלחה! ברוך הבא לעולם האתגרים! 🎊');
                setTimeout(() => {
                    window.location.href = "html/game_site.html";
                }, 1500);
            }
        });

        // אנימציות CSS נוספות
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
