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
       { market: "Kalyan Day", latest_result: "459", time_window: "10:00 AM", top_jodis: [{ value: "45", score_pct: 85 }, { value: "89", score_pct: 78 }], top_panas: [{ value: "450", score_pct: 90 }, { value: "890", score_pct: 82 }] },
       { market: "Kalyan Night", latest_result: "789", time_window: "10:00 PM", top_jodis: [{ value: "78", score_pct: 88 }, { value: "23", score_pct: 75 }], top_panas: [{ value: "780", score_pct: 91 }, { value: "230", score_pct: 80 }] },
       // Add other markets here
     ];

     const marketListContainer = document.getElementById("marketListContainer");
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
