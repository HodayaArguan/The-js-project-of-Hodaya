// //מערך עבור כל השאלות
// const questions = {
//   WhoIsSaidAbout: [

//     {
//       q: `"הנאהבים והנעימים בחייהם ובמותם לא נפרדו"`,
//       answers: ["שלמה ודוד", "אברהם ויצחק", "דוד ויונתן", "שאול ודוד"],
//       correct: 2
//     },
//     {
//       q: `"על מי נאמר שהיה איטר יד ימינו?"`,
//       answers: ["שמשון", "כלב בן יפונה", "אהוד בן גרא", "משה רבנו"],
//       correct: 2
//     },
//     {
//       q: `"המרחם על אכזרים - סופו להתאכזר על רחמנים"`,
//       answers: ["שלמה", "שאול", "אברהם", "דוד"],
//       correct: 1
//     },
//     {
//       q: `"בור סוד שאינו מאבד טיפה"`,
//       answers: ["בארי אב יהושע", "רבי יוחנן בן זכאי", "רבי אליעזר בן הורקנוס", "רב עמרם גאון"],
//       correct: 2
//     },
//     {
//       q: `"נחבא אל הכלים"`,
//       answers: ["דוד", "שאול", "איוב", "נוח"],
//       correct: 1
//     },
//     {
//       q: `"והוא איש מלחמה מנעוריו"`,
//       answers: ["דוד", "שאול", "אבנר", "גלית"],
//       correct: 3
//     },
//     {
//       q: `"ידו בכל ויד כל בו"`,
//       answers: ["זרובבל", "עשיו", "ישמעאל", "נמרוד"],
//       correct: 2
//     },
//     {
//       q: `"מים ביקש חלב נתנה"`,
//       answers: ["בת שבע ודוד", "רות ובועז", "מלכת שבא ושלמה", "יעל וסיסרא"],
//       correct: 3
//     },
//     {
//       q: `"נע ונד תהיה בארץ"`,
//       answers: ["קין", "עזרא", "איוב", "לוט"],
//       correct: 0
//     },
//     {
//       q: `"ממשה עד משה לא קם כמשה"`,
//       answers: ["רמב\"ן", "משה מנדלסון", "רמב\"ם", "משה דיין"],
//       correct: 2
//     }
//   ],
//   money: [

//     {
//       q: `"מה היה תקן הזהב"`,
//       answers: ["ערך הרכוש שבידך תלוי בערך הזהב בשוק ", "כל מטבע חייבת להכיל כמות מינימלית של זהב",
//         "מחירן של כל הנתכות משתנה בהתאם למחיר הזהב", "כסף מקבל את ערכו כנגד כמות זהב מוחזקת"],
//       correct: 3
//     },
//     {
//       q: `"במה השתמשו בעבר במקום מטבעות ושטרות"`,
//       answers: [" צדפים", "כל התשובות נכונות", "יחידות שעורה", "מלח"],
//       correct: 1
//     },
//     {
//       q: `"?מהי רזרבה בנקאית"`,
//       answers: ["סך המזומן שמחזיק הבנק ", "סך הרכוש וההלוואות שמחזיק הבנק",
//          "סך הזהב שמחזיק הבנק", "סך הסכום שחייבים כל הלווים בבנק"],
//       correct: 0
//     },
//     {
//       q: `"?מתי הוקם בנק ישראל"`,
//       answers: [" ה' באייר 1948", "בינואר  02/1950 ", "בדצמבר  01/1954 ", "בינואר  12/1956 "],
//       correct: 2
//     },
//     {
//       q: `"?מיהו האדם העשיר בעולם נכון לשנת 2025"`,
//       answers: ["ביל גייטס", "אלון מאסק", "מארק צוקרברג", "גף בוזס"],
//       correct: 1
//     },
//     {
//       q: `"?כמה שלם אברהם אבינו עבור מערת המכפלה לעפרון"`,
//       answers: ["400", "800", "200", "1000"],
//       correct: 0
//     },
//     {
//       q: `"לפני שהומצא הכסף אנשים התפרנסו בעיקר מ"`,
//       answers: ["תשובות ב ו-ד נכונות", "בצע כסף", "בייביסיטר", "סחר חליפין"],
//       correct: 0
//     },
//     {
//       q: `"איזו עיר בישראל מוגדת כאזור סחר חופשי - הפטור ממעם"`,
//       answers: ["קרני שומרון", "מודיעין עילית", "תל אביב", "עזה"],
//       correct: 3
//     },
//     {
//       q: `"?מה זה ביטקוין"`,
//       answers: ["מטבע מהמאה ה-14", "מטבע מבוזר שאינו כפוף לגוף מרכזי או למדיניות מניטרית של ממשלו",
//          "הכסף בו סוחרים תושבים אשר נשלטים בידי מדינות אחרות", "הכסף שמעבירה ישראל כחלק מסיוע הומינטרי לעזה מידי חודש"],
//       correct: 1
//     },
//     {
//       q: `"?מאיזו תקופה השתמשו ברובל"`,
//       answers: ["המאה ה-19", "המאה ה - 11", "המאה ה -13 ", "המאה ה - 17"],
//       correct: 2
//     }
//   ],
//   israel: [
//     {
//       q: `"מהי עיר הבירה של מדינת ישראל?"`,
//       answers: ["תל אביב", "חיפה", "ירושלים", "באר שבע"],
//       correct: 2
//     },
//     {
//       q: `"באיזו שנה הוקמה מדינת ישראל?"`,
//       answers: ["1945", "1948", "1951", "1967"],
//       correct: 1
//     },
//     {
//       q: `"מהו הנמל המרכזי של ישראל בים התיכון?"`,
//       answers: ["נמל אילת", "נמל אשדוד", "נמל עכו", "נמל תל אביב"],
//       correct: 1
//     },
//     {
//       q: `"איזה מדבר משתרע בדרום הארץ?"`,
//       answers: ["מדבר יהודה", "מדבר סיני", "מדבר סהרה", "מדבר הנגב"],
//       correct: 3
//     },
//     {
//       q: `"מהי העיר הצפונית ביותר בישראל?"`,
//       answers: ["מטולה", "נהריה", "קריית שמונה", "קצרין"],
//       correct: 0
//     },
//     {
//       q: `"מהו ההר הגבוה ביותר בישראל (בתוך הקו הירוק)?"`,
//       answers: ["הר תבור", "הר מירון", "הר החרמון", "הר הגלבוע"],
//       correct: 1
//     },
//     {
//       q: `"על שם מי נקראת מדינת ישראל?"`,
//       answers: ["משה רבנו", "יעקב אבינו", "אברהם אבינו", "ישראל גלילי"],
//       correct: 1
//     },
//     {
//       q: `"מתי שונה שמו של יעקב לישראל?"`,
//       answers: ["כשהיה בבית לבן", "כשהלך להקריב את יצחק", "לא שונה בכלל", "אחרי מאבקו עם המלאך"],
//       correct: 3
//     },
//     {
//       q: `"מה שמו של הנהר שחוצה את ישראל מצפון לדרום?"`,
//       answers: ["ירקון", "נחל חדרה", "ירדן", "קישון"],
//       correct: 2
//     },
//     {
//       q: `"מהם שני הימים המלוחים בישראל?"`,
//       answers: ["ים תיכון וים סוף", "כנרת וים סוף", "ים המלח וים סוף", "ירדן וים התיכון"],
//       correct: 2
//     }
//   ]
//   ,
//   worldWar: [
//     {
//       q: `"מתי פרצה מלחמת העולם הראשונה?"`,
//       answers: ["1914", "1918", "1939", "1905"],
//       correct: 0
//     },
//     {
//       q: `"מהו האירוע שנחשב כטריגר למלחמת העולם הראשונה?"`,
//       answers: ["פלישת גרמניה לפולין", "הצהרת בלפור", "רצח פרנץ פרדיננד", "חתימת הסכם ורסאי"],
//       correct: 2
//     },
//     {
//       q: `"איזו מדינה לא הייתה חלק מהברית המשולשת במלחמת העולם הראשונה?"`,
//       answers: ["גרמניה", "אוסטריה-הונגריה", "איטליה", "בריטניה"],
//       correct: 3
//     },
//     {
//       q: `"מתי החלה מלחמת העולם השנייה?"`,
//       answers: ["1929", "1939", "1941", "1945"],
//       correct: 1
//     },
//     {
//       q: `"איזו מדינה תקפה את פולין וגרמה לפרוץ מלחמת העולם השנייה?"`,
//       answers: ["רוסיה", "גרמניה", "איטליה", "יפן"],
//       correct: 1
//     },
//     {
//       q: `"מה הייתה נקודת ההתחלה הרשמית של מלחמת העולם השנייה?"`,
//       answers: ["הפלישה הנאצית לפולין", "התקפת פרל הארבור", "חתימת הסכם ורסאי", "הפלישה לצרפת"],
//       correct: 0
//     },
//     {
//       q: `"מהו שמה של תוכנית ההשמדה הנאצית נגד העם היהודי?"`,
//       answers: ["הפתרון הסופי", "ליל הבדולח", "מבצע ברברוסה", "המהפכה הגרמנית"],
//       correct: 0
//     },
//     {
//       q: `"כמה יהודים נרצחו בשואה?"`,
//       answers: ["כמיליון", "שישה מיליון", "שלושה מיליון", "עשרה מיליון"],
//       correct: 1
//     },
//     {
//       q: `"איזו מדינה שחררה את מחנה ההשמדה אושוויץ?"`,
//       answers: ["בריטניה", "ארצות הברית", "צרפת", "ברית המועצות"],
//       correct: 3
//     },
//     {
//       q: `"מתי הסתיימה מלחמת העולם השנייה באירופה?"`,
//       answers: ["מאי 1945", "ספטמבר 1945", "אוקטובר 1944", "אפריל 1946"],
//       correct: 0
//     }
//   ],
//   chapters : [
//     {
//       q: 'באיזה פרק מופיעה עשרת הדיברות לראשונה?',
//       answers: ['שמות כ', 'דברים ה', 'שמות יט', 'ויקרא י'],
//       correct: 0
//     },
//     {
//       q: 'באיזה ספר כתובים משלי ושיר השירים?',
//       answers: ['נביאים', 'כתובים', 'חומש', 'תהילים'],
//       correct: 1
//     },

//     {
//       q: 'איזה פרק בתנ"ך מתאר את שיבת ציון אחרי גלות בבל?',
//       answers: ['עזרא', 'נחמיה', 'אסתר', 'דניאל'],
//       correct: 1
//     },
//     {
//       q: 'מהו שם הפרק בו מוצגת הברית בין אברהם אבינו ל-השם?',
//       answers: ['בראשית י"ז', 'בראשית י"ב', 'שמות כ"ד', 'ויקרא ט"ז'],
//       correct: 0
//     },
//     {
//       q: "כמה פרקים יש בספר שמות?",
//       answers: ["14", "88", "4", "40"],
//       correct: 3
//     },
//     {
//       q: "בכל התנ\"ך 929 פרקים לפי החלוקה המקובלת כיום",
//       answers: ["לא נכון", "נכון"],
//       correct: 1
//     },
//     {
//       q: "לאיזה נביא יש הכי מעט פרקים לספרו?",
//       answers: ["עמוס", "ירמיהו", "עובדיה", "שמואל"],
//       correct: 2
//     },
//     {
//       q: "כמה פרקים יש בספר עובדיה?",
//       answers: ["1", "7", "3", "5"],
//       correct: 0
//     },
//     {
//       q: "לאיזה מספרי ספרי התנ\"ך מספר הפרקים הרב ביותר?",
//       answers: ["תהילים", "שמואל", "שמות", "דברים"],
//       correct: 0
//     },
//     {
//       q: "לשממון מוקדשים יותר פרקים בתנ\"ך מאשר כל שופט",
//       answers: ["נכון", "לא נכון"],
//       correct: 0
//     }
//   ]
// }
// let currentQuiz = "";
// let current = 0;
// let score = 0;
// function startQuiz(quiz) {
//   currentQuiz = quiz
//   document.getElementById("menu").style.display = "none";
//   document.getElementById("quiz").style.display = "block";
//   whatAQuis(quiz);
// }


// function whatAQuis(quiz) {
//   let currentQuiz;
//   currentQuiz = quiz;
//   currentIndex = 0;
//   showQuestion(currentQuiz, currentIndex)

// }

// function showQuestion(currentQuiz, currentIndex) {
//   //מוציא את אובייקט שאלה מלאה מתוך המערך
//   const question = questions[currentQuiz][currentIndex]
//   document.getElementById("question").innerHTML = question.q
//   document.getElementById("answers").innerHTML = ""
//   question.answers.forEach((answerText, index) => {
//     //יצירת כפתור לתשובה
//     const btn = document.createElement('button')
//     //הכנסת התשובה
//     btn.innerText = answerText
//     btn.classList.add("answer-btn");

//     btn.addEventListener("click", () => {
//       checkAnswer(btn, index, currentQuiz, currentIndex)
//     })
//     document.getElementById("answers").appendChild(btn);

//   });



// }

// function checkAnswer(button, index, currentQuiz, currentIndex) {
//   //הכנסת התשובה הנכונה לתוך משתנה
//   const correctIndex = questions[currentQuiz][currentIndex].correct;
//   //חיפוש בכפתור את אלמנט התשובה
//   const buttons = document.querySelectorAll("#answers button");

//   // מנע לחיצות חוזרות
//   buttons.forEach(btn => btn.disabled = true);

//   if (index === correctIndex) {
//     button.classList.add("correct");
//     score++;
//   } else {
//     button.classList.add("wrong");
//     buttons[correctIndex].classList.add("correct");
//   }

//   // מעבר לשאלה הבאה אחרי שנייה
//   setTimeout(() => {
//     //תעדכן את המיקום במערך השאלות
//     currentIndex++;
//     //אם לא סיימת תציג את השאלה הנוכחית
//     if (currentIndex < questions[currentQuiz].length) {
//       showQuestion(currentQuiz, currentIndex);
//     } else {
//       endQuiz();
//     }
//   }, 1000);
// }

// function endQuiz() {
//   //תסתיר חידון
//   document.getElementById("quiz").style.display = "none";
//   //תציג את תיבת סיכום המשחק
//   document.getElementById("end").style.display = "block";
//   document.getElementById("score").innerText = `ענית נכון על ${score} מתוך ${questions[currentQuiz].length} שאלות.`;
// }

// function restart() {
//   current = 0;
//   score = 0;
//   document.getElementById("quiz").style.display = "block";
//   document.getElementById("end").style.display = "none";
//   window.location.href = "../html/index.html"
// }
// // function index(){
// //     window.location.href="../html/index.html"
// // }
// window.onload = function () {
//   document.getElementById("quiz").style.display = "none";
// };
// מערך עבור כל השאלות
// מערך עבור כל השאלות
const questions = {
  WhoIsSaidAbout: [
    {
      q: `"הנאהבים והנעימים בחייהם ובמותם לא נפרדו"`,
      answers: ["שלמה ודוד", "אברהם ויצחק", "דוד ויונתן", "שאול ודוד"],
      correct: 2
    },
    {
      q: `"על מי נאמר שהיה איטר יד ימינו?"`,
      answers: ["שמשון", "כלב בן יפונה", "אהוד בן גרא", "משה רבנו"],
      correct: 2
    },
    {
      q: `"המרחם על אכזרים - סופו להתאכזר על רחמנים"`,
      answers: ["שלמה", "שאול", "אברהם", "דוד"],
      correct: 1
    },
    {
      q: `"בור סוד שאינו מאבד טיפה"`,
      answers: ["בארי אב יהושע", "רבי יוחנן בן זכאי", "רבי אליעזר בן הורקנוס", "רב עמרם גאון"],
      correct: 2
    },
    {
      q: `"נחבא אל הכלים"`,
      answers: ["דוד", "שאול", "איוב", "נוח"],
      correct: 1
    },
    {
      q: `"והוא איש מלחמה מנעוריו"`,
      answers: ["דוד", "שאול", "אבנר", "גלית"],
      correct: 3
    },
    {
      q: `"ידו בכל ויד כל בו"`,
      answers: ["זרובבל", "עשיו", "ישמעאל", "נמרוד"],
      correct: 2
    },
    {
      q: `"מים ביקש חלב נתנה"`,
      answers: ["בת שבע ודוד", "רות ובועז", "מלכת שבא ושלמה", "יעל וסיסרא"],
      correct: 3
    },
    {
      q: `"נע ונד תהיה בארץ"`,
      answers: ["קין", "עזרא", "איוב", "לוט"],
      correct: 0
    },
    {
      q: `"ממשה עד משה לא קם כמשה"`,
      answers: ["רמב\"ן", "משה מנדלסון", "רמב\"ם", "משה דיין"],
      correct: 2
    }
  ],
  money: [
    {
      q: `"מה היה תקן הזהב"`,
      answers: ["ערך הרכוש שבידך תלוי בערך הזהב בשוק", "כל מטבע חייבת להכיל כמות מינימלית של זהב", "מחירן של כל הנתכות משתנה בהתאם למחיר הזהב", "כסף מקבל את ערכו כנגד כמות זהב מוחזקת"],
      correct: 3
    },
    {
      q: `"במה השתמשו בעבר במקום מטבעות ושטרות"`,
      answers: ["צדפים", "כל התשובות נכונות", "יחידות שעורה", "מלח"],
      correct: 1
    },
    {
      q: `"מהי רזרבה בנקאית?"`,
      answers: ["סך המזומן שמחזיק הבנק", "סך הרכוש וההלוואות שמחזיק הבנק", "סך הזהב שמחזיק הבנק", "סך הסכום שחייבים כל הלווים בבנק"],
      correct: 0
    },
    {
      q: `"מתי הוקם בנק ישראל?"`,
      answers: ["ה' באייר 1948", "בינואר 02/1950", "בדצמבר 01/1954", "בינואר 12/1956"],
      correct: 2
    },
    {
      q: `"מיהו האדם העשיר בעולם נכון לשנת 2025?"`,
      answers: ["ביל גייטס", "אלון מאסק", "מארק צוקרברג", "ג'ף בזוס"],
      correct: 1
    },
    {
      q: `"כמה שלם אברהם אבינו עבור מערת המכפלה לעפרון?"`,
      answers: ["400", "800", "200", "1000"],
      correct: 0
    },
    {
      q: `"לפני שהומצא הכסף אנשים התפרנסו בעיקר מ"`,
      answers: ["תשובות ב ו-ד נכונות", "בצע כסף", "בייביסיטר", "סחר חליפין"],
      correct: 0
    },
    {
      q: `"איזו עיר בישראל מוגדת כאזור סחר חופשי - הפטור ממעם?"`,
      answers: ["קרני שומרון", "מודיעין עילית", "תל אביב", "אילת"],
      correct: 3
    },
    {
      q: `"מה זה ביטקוין?"`,
      answers: ["מטבע מהמאה ה-14", "מטבע מבוזר שאינו כפוף לגוף מרכזי או למדיניות מוניטרית של ממשלה", "הכסף בו סוחרים תושבים אשר נשלטים בידי מדינות אחרות", "הכסף שמעבירה ישראל כחלק מסיוע הומניטרי לעזה מידי חודש"],
      correct: 1
    },
    {
      q: `"מאיזו תקופה השתמשו ברובל?"`,
      answers: ["המאה ה-19", "המאה ה-11", "המאה ה-13", "המאה ה-17"],
      correct: 2
    }
  ],
  israel: [
    {
      q: `"מהי עיר הבירה של מדינת ישראל?"`,
      answers: ["תל אביב", "חיפה", "ירושלים", "באר שבע"],
      correct: 2
    },
    {
      q: `"באיזו שנה הוקמה מדינת ישראל?"`,
      answers: ["1945", "1948", "1951", "1967"],
      correct: 1
    },
    {
      q: `"מהו הנמל המרכזי של ישראל בים התיכון?"`,
      answers: ["נמל אילת", "נמל אשדוד", "נמל עכו", "נמל תל אביב"],
      correct: 1
    },
    {
      q: `"איזה מדבר משתרע בדרום הארץ?"`,
      answers: ["מדבר יהודה", "מדבר סיני", "מדבר סהרה", "מדבר הנגב"],
      correct: 3
    },
    {
      q: `"מהי העיר הצפונית ביותר בישראל?"`,
      answers: ["מטולה", "נהריה", "קריית שמונה", "קצרין"],
      correct: 0
    },
    {
      q: `"מהו ההר הגבוה ביותר בישראל (בתוך הקו הירוק)?"`,
      answers: ["הר תבור", "הר מירון", "הר החרמון", "הר הגלבוע"],
      correct: 1
    },
    {
      q: `"על שם מי נקראת מדינת ישראל?"`,
      answers: ["משה רבנו", "יעקב אבינו", "אברהם אבינו", "ישראל גלילי"],
      correct: 1
    },
    {
      q: `"מתי שונה שמו של יעקב לישראל?"`,
      answers: ["כשהיה בבית לבן", "כשהלך להקריב את יצחק", "לא שונה בכלל", "אחרי מאבקו עם המלאך"],
      correct: 3
    },
    {
      q: `"מה שמו של הנהר שחוצה את ישראל מצפון לדרום?"`,
      answers: ["ירקון", "נחל חדרה", "ירדן", "קישון"],
      correct: 2
    },
    {
      q: `"מהם שני הימים המלוחים בישראל?"`,
      answers: ["ים תיכון וים סוף", "כנרת וים סוף", "ים המלח וים סוף", "ירדן וים התיכון"],
      correct: 2
    }
  ],
  worldWar: [
    {
      q: `"מתי פרצה מלחמת העולם הראשונה?"`,
      answers: ["1914", "1918", "1939", "1905"],
      correct: 0
    },
    {
      q: `"מהו האירוע שנחשב כטריגר למלחמת העולם הראשונה?"`,
      answers: ["פלישת גרמניה לפולין", "הצהרת בלפור", "רצח פרנץ פרדיננד", "חתימת הסכם ורסאי"],
      correct: 2
    },
    {
      q: `"איזו מדינה לא הייתה חלק מהברית המשולשת במלחמת העולם הראשונה?"`,
      answers: ["גרמניה", "אוסטריה-הונגריה", "איטליה", "בריטניה"],
      correct: 3
    },
    {
      q: `"מתי החלה מלחמת העולם השנייה?"`,
      answers: ["1929", "1939", "1941", "1945"],
      correct: 1
    },
    {
      q: `"איזו מדינה תקפה את פולין וגרמה לפרוץ מלחמת העולם השנייה?"`,
      answers: ["רוסיה", "גרמניה", "איטליה", "יפן"],
      correct: 1
    },
    {
      q: `"מה הייתה נקודת ההתחלה הרשמית של מלחמת העולם השנייה?"`,
      answers: ["הפלישה הנאצית לפולין", "התקפת פרל הארבור", "חתימת הסכם ורסאי", "הפלישה לצרפת"],
      correct: 0
    },
    {
      q: `"מהו שמה של תוכנית ההשמדה הנאצית נגד העם היהודי?"`,
      answers: ["הפתרון הסופי", "ליל הבדולח", "מבצע ברברוסא", "המהפכה הגרמנית"],
      correct: 0
    },
    {
      q: `"כמה יהודים נרצחו בשואה?"`,
      answers: ["כמיליון", "שישה מיליון", "שלושה מיליון", "עשרה מיליון"],
      correct: 1
    },
    {
      q: `"איזו מדינה שחררה את מחנה ההשמדה אושוויץ?"`,
      answers: ["בריטניה", "ארצות הברית", "צרפת", "ברית המועצות"],
      correct: 3
    },
    {
      q: `"מתי הסתיימה מלחמת העולם השנייה באירופה?"`,
      answers: ["מאי 1945", "ספטמבר 1945", "אוקטובר 1944", "אפריל 1946"],
      correct: 0
    }
  ],
  chapters: [
    {
      q: 'באיזה פרק מופיעה עשרת הדיברות לראשונה?',
      answers: ['שמות כ', 'דברים ה', 'שמות יט', 'ויקרא י'],
      correct: 0
    },
    {
      q: 'באיזה ספר כתובים משלי ושיר השירים?',
      answers: ['נביאים', 'כתובים', 'חומש', 'תהילים'],
      correct: 1
    },
    {
      q: 'איזה פרק בתנ"ך מתאר את שיבת ציון אחרי גלות בבל?',
      answers: ['עזרא', 'נחמיה', 'אסתר', 'דניאל'],
      correct: 1
    },
    {
      q: 'מהו שם הפרק בו מוצגת הברית בין אברהם אבינו ל-השם?',
      answers: ['בראשית י"ז', 'בראשית י"ב', 'שמות כ"ד', 'ויקרא ט"ז'],
      correct: 0
    },
    {
      q: "כמה פרקים יש בספר שמות?",
      answers: ["14", "88", "4", "40"],
      correct: 3
    },
    {
      q: "בכל התנ\"ך 929 פרקים לפי החלוקה המקובלת כיום",
      answers: ["לא נכון", "נכון"],
      correct: 1
    },
    {
      q: "לאיזה נביא יש הכי מעט פרקים לספרו?",
      answers: ["עמוס", "ירמיהו", "עובדיה", "שמואל"],
      correct: 2
    },
    {
      q: "כמה פרקים יש בספר עובדיה?",
      answers: ["1", "7", "3", "5"],
      correct: 0
    },
    {
      q: "לאיזה מספרי ספרי התנ\"ך מספר הפרקים הרב ביותר?",
      answers: ["תהילים", "שמואל", "שמות", "דברים"],
      correct: 0
    },
    {
      q: "לשמשון מוקדשים יותר פרקים בתנ\"ך מאשר כל שופט",
      answers: ["נכון", "לא נכון"],
      correct: 0
    }
  ]
};

let currentQuiz = "";
let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;
let questionAnswered = false;

function startQuiz(quiz) {
  currentQuiz = quiz;
  currentIndex = 0;
  score = 0;

  document.getElementById("menu").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  document.getElementById("end").classList.add("hidden");

  document.getElementById("total-questions").textContent = questions[quiz].length;

  showQuestion();
}

function showQuestion() {
  if (currentIndex >= questions[currentQuiz].length) {
    endQuiz();
    return;
  }

  questionAnswered = false;
  timeLeft = 10;

  const question = questions[currentQuiz][currentIndex];

  // עדכון מונה השאלות
  document.getElementById("current-question").textContent = currentIndex + 1;

  // הצגת השאלה
  document.getElementById("question").innerHTML = question.q;

  // ניקוי תשובות קודמות
  const answersContainer = document.getElementById("answers");
  answersContainer.innerHTML = "";

  // יצירת כפתורי תשובות
  question.answers.forEach((answerText, index) => {
    const btn = document.createElement('button');
    btn.innerText = answerText;
    btn.classList.add("answer-btn");
    btn.addEventListener("click", () => {
      if (!questionAnswered) {
        checkAnswer(btn, index);
      }
    });
    answersContainer.appendChild(btn);
  });

  // התחלת הטיימר
  startTimer();
}

function startTimer() {
  const timerCircle = document.getElementById("timer-circle");
  const timerNumber = document.getElementById("timer-number");
  const timerProgress = document.getElementById("timer-progress");

  timerCircle.classList.remove("warning");
  timerNumber.classList.remove("warning");

  // איפוס האנימציה
  timerCircle.style.animation = "none";
  setTimeout(() => {
    timerCircle.style.animation = "rotate 10s linear infinite";
  }, 10);

  timer = setInterval(() => {
    timeLeft--;
    timerNumber.textContent = timeLeft;

    // עדכון פס ההתקדמות הווירטואלי (רק לחישוב צבעים)
    const progressPercent = (timeLeft / 10) * 100;
    const progressDegrees = ((10 - timeLeft) / 10) * 360;

    // שינוי צבע המעגל בהתאם לזמן הנותר
    if (timeLeft <= 3) {
      timerCircle.style.background = `conic-gradient(
              from 0deg,
              #f44336 0deg,
              #ff5722 ${progressDegrees}deg,
              rgba(244, 67, 54, 0.3) ${progressDegrees}deg,
              rgba(244, 67, 54, 0.3) 360deg
          )`;
    } else if (timeLeft <= 5) {
      timerCircle.style.background = `conic-gradient(
              from 0deg,
              #ff9800 0deg,
              #ffeb3b ${progressDegrees}deg,
              rgba(255, 152, 0, 0.3) ${progressDegrees}deg,
              rgba(255, 152, 0, 0.3) 360deg
          )`;
    }

    // אזהרה ב-3 השניות האחרונות
    if (timeLeft <= 3) {
      timerCircle.classList.add("warning");
      timerNumber.classList.add("warning");
    }

    // זמן נגמר
    if (timeLeft <= 0) {
      clearInterval(timer);
      timerCircle.style.animation = "none";
      if (!questionAnswered) {
        timeUp();
      }
    }
  }, 1000);
}

function timeUp() {
  questionAnswered = true;
  const buttons = document.querySelectorAll("#answers button");
  const correctIndex = questions[currentQuiz][currentIndex].correct;

  // מניעת לחיצות נוספות
  buttons.forEach(btn => btn.disabled = true);

  // הדגשת התשובה הנכונה
  buttons[correctIndex].classList.add("correct");

  // מעבר לשאלה הבאה אחרי שנייה
  setTimeout(() => {
    currentIndex++;
    showQuestion();
  }, 2000);
}

function checkAnswer(button, index) {
  questionAnswered = true;
  clearInterval(timer);

  const correctIndex = questions[currentQuiz][currentIndex].correct;
  const buttons = document.querySelectorAll("#answers button");

  // מניעת לחיצות חוזרות
  buttons.forEach(btn => btn.disabled = true);

  if (index === correctIndex) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
    buttons[correctIndex].classList.add("correct");
  }

  // מעבר לשאלה הבאה אחרי שנייה
  setTimeout(() => {
    currentIndex++;
    showQuestion();
  }, 2000);
}

function endQuiz() {
  clearInterval(timer);
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("end").classList.remove("hidden");

  const totalQuestions = questions[currentQuiz].length;
  const percentage = Math.round((score / totalQuestions) * 100);

  let message = "";
  if (percentage >= 90) {
    message = "🏆 מעולה! אתה מומחה אמיתי!";
  } else if (percentage >= 70) {
    message = "👏 כל הכבוד! ביצועים טובים מאוד!";
  } else if (percentage >= 50) {
    message = "👍 לא רע! אפשר להשתפר...";
  } else {
    message = "💪 אל תתייאש, תנסה שוב!";
  }

  document.getElementById("score").innerHTML = `
      <div style="font-size: 24px; margin-bottom: 10px;">${message}</div>
      <div>ענית נכון על <strong>${score}</strong> מתוך <strong>${totalQuestions}</strong> שאלות</div>`
      }

function restart(){

  window.location.href='trivia.html'
}