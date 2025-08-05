
async function fetchStockData() {
  const symbol = document.getElementById("stockSymbol").value.toUpperCase();
  const apiKey = "YOUR_API_KEY_HERE";  // Replace with your Alpha Vantage API key
  const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${apiKey}`;

  const errorElement = document.getElementById("error");
  errorElement.textContent = ""; // Clear old errors

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!data["Time Series (Daily)"]) {
      throw new Error("Invalid stock symbol or API limit exceeded.");
    }

    const timeSeries = data["Time Series (Daily)"];
    const dates = Object.keys(timeSeries).slice(0, 5).reverse();
    const prices = dates.map(date => parseFloat(timeSeries[date]["4. close"]));

    drawChart(dates, prices, symbol);
  } catch (error) {
    errorElement.textContent = error.message;
  }
}

function drawChart(labels, data, symbol) {
  const ctx = document.getElementById("stockChart").getContext("2d");

  // Show symbol heading
  document.getElementById("stockTitle").textContent = `${symbol} Stock Overview`;

  if (window.myChart) {
    window.myChart.destroy();
  }

  window.myChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: `${symbol} Closing Prices (Last 5 Days)`,
        data: data,
        borderColor: "#007bff",
        backgroundColor: "rgba(0,123,255,0.2)",
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true
        }
      }
    }
  });
}
