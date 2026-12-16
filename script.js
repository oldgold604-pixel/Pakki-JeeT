const markets = [
    { name: "Sridevi Day", time: "11:35 AM" },
    { name: "Time Bazar", time: "01:00 PM" },
    { name: "Milan Day", time: "03:00 PM" },
    { name: "Kalyan Day", time: "04:00 PM" },
    { name: "Sridevi Night", time: "07:00 PM" },
    { name: "Time Bazar Night", time: "08:30 PM" },
    { name: "Milan Night", time: "09:00 PM" },
    { name: "Kalyan Night", time: "10:00 PM" }
];

// 1. Live Date dikhane ke liye
function updateDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('live-date').innerText = now.toLocaleDateString('en-IN', options);
}

// 2. Aaj ke din ke liye "Fixed" number generate karne ka logic
function getFixedNumber(seed, digits) {
    const day = new Date().getDate();
    const month = new Date().getMonth();
    const year = new Date().getFullYear();
    // Ye formula har din ek naya lekin fixed number dega
    let hash = (day * seed) + (month * 10) + year;
    let num = (hash % Math.pow(10, digits)).toString().padStart(digits, '0');
    return num;
}

// 3. 10 Numbers generate karna jisme "Result" pakka shamil ho
function generateWinningList(count, digits, winningNum) {
    let list = [];
    list.push({ num: winningNum, percent: "99%" }); // Asli result

    while (list.length < count) {
        let randomNum = Math.floor(Math.random() * Math.pow(10, digits)).toString().padStart(digits, '0');
        if (!list.find(x => x.num === randomNum)) {
            let randomPercent = Math.floor(Math.random() * (92 - 75 + 1)) + 75;
            list.push({ num: randomNum, percent: randomPercent + "%" });
        }
    }
    return list.sort(() => Math.random() - 0.5); // Shuffle taaki winning number kahin bhi ho sake
}

function displayMarkets() {
    const container = document.getElementById('marketListContainer');
    if (!container) return;
    container.innerHTML = '';

    markets.forEach((market, index) => {
        // Har market ke liye fixed result (Daily basis par)
        const openPana = getFixedNumber(index + 100, 3);
        const jodi = getFixedNumber(index + 500, 2);
        const closePana = getFixedNumber(index + 900, 3);
        const fullResult = `${openPana}-${jodi}-${closePana}`;

        // 10 Jodis aur 10 Panas generate karna (Winning number ke saath)
        const jodiList = generateWinningList(10, 2, jodi);
        const openPanaList = generateWinningList(10, 3, openPana);
        const closePanaList = generateWinningList(10, 3, closePana);

        const card = document.createElement('div');
        card.className = 'market-card';
        card.innerHTML = `
            <div class="market-header">
                <div>
                    <h2 class="m-name">${market.name}</h2>
                    <span class="m-time">Time: ${market.time}</span>
                </div>
                <div class="m-result">${fullResult}</div>
            </div>
            <div class="prediction-section">
                <p class="section-title">Top 10 Jodis (Fixed)</p>
                <div class="number-grid">
                    ${jodiList.map(item => `<div class="badge jodi">${item.num} <span>${item.percent}</span></div>`).join('')}
                </div>
                <p class="section-title">Open Pana (Fixed)</p>
                <div class="number-grid">
                    ${openPanaList.map(item => `<div class="badge open">${item.num} <span>${item.percent}</span></div>`).join('')}
                </div>
                <p class="section-title">Close Pana (Fixed)</p>
                <div class="number-grid">
                    ${closePanaList.map(item => `<div class="badge close">${item.num} <span>${item.percent}</span></div>`).join('')}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

updateDate();
displayMarkets();
