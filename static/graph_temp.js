// graph_temp.js

document.addEventListener("DOMContentLoaded", () => {
  loadTemperatureHistoryFromFile();
});

async function loadTemperatureHistoryFromFile() {
  try {
    const fileUrl = document.body.dataset.historyUrl;
    if (!fileUrl) {
      console.error("Attribut data-history-url manquant.");
      return;
    }

    // Contournement du cache
    const response = await fetch(fileUrl + "?t=" + Date.now());
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }

    const data = await response.json();

    // Tri chronologique
    const sorted = data.sort(
      (a, b) => new Date(a.dt).getTime() - new Date(b.dt).getTime()
    );

    const labels = sorted.map(m =>
      new Date(m.dt).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      })
    );

    const temps = sorted.map(m => m.temp);

    const ctx = document.getElementById("tempChart").getContext("2d");

    Chart.register(ChartDataLabels);

    new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Température (°C)",
            data: temps,
            borderColor: "rgba(37, 99, 235, 1)",
            backgroundColor: "rgba(37, 99, 235, 0.20)",
            tension: 0.25,
            pointRadius: 4,
            pointHoverRadius: 6
          }
        ]
      },
      options: {
        plugins: {
          legend: { display: false },
          tooltip: { enabled: true },

          datalabels: {
            anchor: "end",
            align: "top",
            offset: -4,       // empêche les valeurs de descendre
            clamp: true,
            clip: true,
            color: "#000",
            backgroundColor: "rgba(191, 219, 254, 0.8)",
            borderRadius: 3,
            padding: 4,
            font: { size: 12, weight: "bold" },
            formatter: value => value + " °C"
          }
        },

        scales: {
          x: {
            title: { display: true, text: "Temps" }
          },
          y: {
            title: { display: true, text: "Température (°C)" },
            min: 0,
            max: 50,
            reverse: false     // garantit un axe Y normal
          }
        },

        responsive: true,
        maintainAspectRatio: false
      }
    });
  } catch (err) {
    console.error("Erreur:", err);
  }
}
