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

// Helper function to generate random numbers for prediction
function generateNumbers(count, digits) {
    let nums = [];
    for (let i = 0; i < count; i++) {
        let num = Math.floor(Math.random() * Math.pow(10, digits)).toString().padStart(digits, '0');
        let percent = Math.floor(Math.random() * (99 - 70 + 1)) + 70; // 70% to 99%
        nums.push({ num, percent });
    }
    return nums;
}

function displayMarkets() {
    const container = document.getElementById('marketListContainer');
    container.innerHTML = ''; // Clear old data

    markets.forEach(market => {
        // Generate 8 Jodis (6-10 ke beech)
        const jodis = generateNumbers(8, 2);
        // Generate 7 Open Panas (5-10 ke beech)
        const openPanas = generateNumbers(7, 3);
        // Generate 7 Close Panas (5-10 ke beech)
        const closePanas = generateNumbers(7, 3);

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

// Run on load
displayMarkets();
