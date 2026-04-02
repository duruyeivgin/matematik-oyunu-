let score = 0;
let currentQ = 0;

const questions = [
    { t1: "Kenarlar: 5, 12, 13 cm", t2: "Kenarlar: 5, 12, 13 cm", ans: "KKK" },
    { t1: "Kenarlar: 6, 8 cm | Aradaki Açı: 40°", t2: "Kenarlar: 6, 8 cm | Aradaki Açı: 40°", ans: "KAK" },
    { t1: "Açılar: 50°, 70° | Aradaki Kenar: 10 cm", t2: "Açılar: 50°, 70° | Aradaki Kenar: 10 cm", ans: "AKA" },
    { t1: "Açılar: 60°, 80°, 40° | Kenar: 5 cm", t2: "Açılar: 60°, 80°, 40° | Kenar: 10 cm", ans: "BENZER" },
    { t1: "Kenarlar: 3, 4, 5 cm", t2: "Kenarlar: 3, 4, 5 cm", ans: "KKK" },
    { t1: "Kenar: 7 cm | Açılar: 30°, 110°", t2: "Kenar: 7 cm | Açılar: 30°, 110°", ans: "AKA" },
    { t1: "Açılar: 90°, 45°, 45°", t2: "Açılar: 90°, 45°, 45° (Farklı boyut)", ans: "BENZER" },
    { t1: "Kenarlar: 10, 10 cm | Açı: 60°", t2: "Kenarlar: 10, 10 cm | Açı: 60°", ans: "KAK" },
    { t1: "Kenarlar: 2, 3, 4 cm", t2: "Kenarlar: 4, 6, 8 cm", ans: "BENZER" },
    { t1: "Tüm kenarlar 6 cm", t2: "Tüm kenarlar 6 cm", ans: "KKK" }
];

// Soruları karıştır (Her seferinde farklı gelsin)
questions.sort(() => Math.random() - 0.5);

function loadQuestion() {
    if (currentQ < 10) {
        document.getElementById('t1-text').innerText = questions[currentQ].t1;
        document.getElementById('t2-text').innerText = questions[currentQ].t2;
        document.getElementById('q-count').innerText = currentQ + 1;
    } else {
        alert("Oyun bitti! Toplam Puanın: " + score);
        location.reload(); 
    }
}

function check(choice) {
    const feedback = document.getElementById('feedback');
    if (choice === questions[currentQ].ans) {
        score += 10;
        feedback.innerText = "Doğru! 🎉";
        feedback.style.color = "green";
    } else {
        feedback.innerText = "Yanlış! Cevap: " + questions[currentQ].ans;
        feedback.style.color = "red";
    }
    document.getElementById('score').innerText = score;
    currentQ++;
    setTimeout(() => {
        feedback.innerText = "";
        loadQuestion();
    }, 1500);
}

loadQuestion();