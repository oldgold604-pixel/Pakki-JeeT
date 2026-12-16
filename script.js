const markets = [
    { name: "Sridevi Day", time: "11:35 AM", result: "123-45-678" },
    { name: "Time Bazar", time: "01:00 PM", result: "234-56-789" },
    { name: "Milan Day", time: "03:00 PM", result: "345-67-890" },
    { name: "Kalyan Day", time: "04:00 PM", result: "456-78-901" },
    { name: "Sridevi Night", time: "07:00 PM", result: "567-89-012" },
    { name: "Time Bazar Night", time: "08:30 PM", result: "678-90-123" },
    { name: "Milan Night", time: "09:00 PM", result: "789-01-234" },
    { name: "Kalyan Night", time: "10:00 PM", result: "890-12-345" }
];

// Function to generate numbers and inject the REAL result
function generateSmartNumbers(count, digits, correctNum) {
    let nums = [];
    // 1. Pehle asli result wala number daal dete hain high percentage ke saath
    nums.push({ num: correctNum, percent: Math.floor(Math.random() * (99 - 95 + 1)) + 95 });

    // 2. Baaki ke random numbers bhar dete hain
    for (let i = 1; i < count; i++) {
        let randomNum = Math.floor(Math.random() * Math.pow(10, digits)).toString().padStart(digits, '0');
        // Duplicate na ho isliye check
        if (randomNum !== correctNum) {
            let percent = Math.floor(Math.random() * (92 - 70 + 1)) + 70;
            nums.push({ num: randomNum, percent });
        } else {
            i--; // Agar duplicate nikla toh ek baar phir try karo
        }
    }
    // 3. List ko shuffle (aage-piche) kar dete hain taaki asli number hamesha pehle na dikhe
    return nums.sort(() => Math.random() - 0.5);
}

function displayMarkets() {
    const container = document.getElementById('marketListContainer');
    if(!container) return;
    container.innerHTML = ''; 

    markets.forEach(market => {
        // Result string ko todna (e.g., "123-45-678" -> ["123", "45", "678"])
        const parts = market.result.split('-');
        const realOpenPana = parts[0];
        const realJodi = parts[1];
        const realClosePana = parts[2];

        // Ab smart numbers generate karenge jo result ko include karein
        const jodis = generateSmartNumbers(8, 2, realJodi);
        const openPanas = generateSmartNumbers(7, 3, realOpenPana);
        const closePanas = generateSmartNumbers(7, 3, realClosePana);

        const marketCard = document.createElement('div');
        marketCard.className = 'market-card';
        marketCard.innerHTML = `
            <div class="market-header">
                <div>
                    <h2 style="color: #d32f2f; margin: 0;">${market.name}</h2>
                    <span style="font-size: 0.8rem; color: #666;">Time: ${market.time}</span>
                </div>
                <div style="font-size: 1.5rem; font-weight: bold; color: #333;">${market.result}</div>
            </div>
            <div class="prediction-section">
                <p class="section-title">Top Jodis (8 Signals)</p>
                <div class="number-grid">
                    ${jodis.map(j => `<div class="badge jodi">${j.num} <span>${j.percent}%</span></div>`).join('')}
                </div>
                <p class="section-title">Open Pana (7 Signals)</p>
                <div class="number-grid">
                    ${openPanas.map(p => `<div class="badge pana-open">${p.num} <span>${p.percent}%</span></div>`).join('')}
                </div>
                <p class="section-title">Close Pana (7 Signals)</p>
                <div class="number-grid">
                    ${closePanas.map(p => `<div class="badge pana-close">${p.num} <span>${p.percent}%</span></div>`).join('')}
                </div>
            </div>
        `;
        container.appendChild(marketCard);
    });
}

displayMarkets();
