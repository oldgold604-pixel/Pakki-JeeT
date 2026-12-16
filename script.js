const specificMarkets = [
  "Kalyan Day", "Kalyan Night",
  "Milan Day", "Milan Night",
  "Sridevi Day", "Sridevi Night",
  "Time Bazar Day", "Time Bazar Night"
];

function calculateJodi(digit1, digit2) {
  return (digit1 + digit2) % 10;
}

function calculatePana(digit1, digit2, digit3) {
  return (digit1 + digit2 + digit3) % 10;
}

function renderMarkets() {
  const markets = [
    {
      market: "Kalyan Day", latest_result: "459", time_window: "10:00 AM",
      top_jodis: [{ value: "45", score_pct: 85 }, { value: "89", score_pct: 78 }],
      top_panas: [{ value: "450", score_pct: 90 }, { value: "890", score_pct: 82 }]
    },
    {
      market: "Kalyan Night", latest_result: "789", time_window: "10:00 PM",
      top_jodis: [{ value: "78", score_pct: 88 }, { value: "23", score_pct: 75 }],
      top_panas: [{ value: "780", score_pct: 91 }, { value: "230", score_pct: 80 }]
    },
    {
      market: "Milan Day", latest_result: "123", time_window: "12:00 PM",
      top_jodis: [{ value: "12", score_pct: 80 }, { value: "34", score_pct: 72 }],
      top_panas: [{ value: "120", score_pct: 85 }, { value: "340", score_pct: 78 }]
    },
    {
      market: "Milan Night", latest_result: "567", time_window: "09:00 PM",
      top_jodis: [{ value: "56", score_pct: 82 }, { value: "78", score_pct: 74 }],
      top_panas: [{ value: "560", score_pct: 88 }, { value: "780", score_pct: 81 }]
    },
    {
      market: "Sridevi Day", latest_result: "234", time_window: "11:30 AM",
      top_jodis: [{ value: "23", score_pct: 79 }, { value: "45", score_pct: 70 }],
      top_panas: [{ value: "230", score_pct: 83 }, { value: "450", score_pct: 76 }]
    },
    {
      market: "Sridevi Night", latest_result: "678", time_window: "08:30 PM",
      top_jodis: [{ value: "67", score_pct: 84 }, { value: "89", score_pct: 77 }],
      top_panas: [{ value: "670", score_pct: 89 }, { value: "890", score_pct: 82 }]
    },
    {
      market: "Time Bazar Day", latest_result: "345", time_window: "01:00 PM",
      top_jodis: [{ value: "34", score_pct: 81 }, { value: "56", score_pct: 73 }],
      top_panas: [{ value: "340", score_pct: 86 }, { value: "560", score_pct: 79 }]
    },
    {
      market: "Time Bazar Night", latest_result: "890", time_window: "10:30 PM",
      top_jodis: [{ value: "89", score_pct: 87 }, { value: "01", score_pct: 76 }],
      top_panas: [{ value: "890", score_pct: 92 }, { value: "010", score_pct: 80 }]
    }
  ];

  const marketListContainer = document.getElementById("marketListContainer");
  if (!marketListContainer) {
    console.error("marketListContainer element not found!");
    return;
  }

  marketListContainer.innerHTML = markets.map((market) => `
    <div class="market-block">
      <div class="market-top-row">
        <div class="m-title">${market.market}</div>
        <div class="m-result">${market.latest_result}</div>
        <div class="m-time">${market.time_window}</div>
      </div>
      <div class="signal-panel">
        <div class="sig-group">
          <div class="sig-label"><span>Top Jodis (${market.top_jodis.length} Signals)</span></div>
          <div class="badge-row">
            ${market.top_jodis.map((jodi) => `
              <span class="num-chip jodi">${jodi.value} <span class="chip-pct">${jodi.score_pct}%</span></span>
            `).join("")}
          </div>
        </div>
        <div class="sig-group">
          <div class="sig-label"><span>Top Panas (${market.top_panas.length} Signals)</span></div>
          <div class="badge-row">
            ${market.top_panas.map((pana) => `
              <span class="num-chip pana">${pana.value} <span class="chip-pct">${pana.score_pct}%</span></span>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

renderMarkets();
