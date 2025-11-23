document.addEventListener("DOMContentLoaded", () => {
  loadHumidityHistoryFromFile();
});

async function loadHumidityHistoryFromFile() {
  try {
    const fileUrl = document.body.dataset.historyUrl;

    const response = await fetch(fileUrl + "?t=" + Date.now());
    const data = await response.json();

    const sorted = data.sort(
      (a, b) => new Date(a.dt).getTime() - new Date(b.dt).getTime()
    );

    const labels = sorted.map(m =>
      new Date(m.dt).toLocaleTimeString()
    );

    const humidities = sorted.map(m => m.hum);

    const ctx = document.getElementById("humChart").getContext("2d");

    // Activation du plugin DataLabels
    Chart.register(ChartDataLabels);

    new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Humidité (%)",
            data: humidities,
            borderColor: "rgba(16, 185, 129, 1)",
            backgroundColor: "rgba(16, 185, 129, 0.20)",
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

          // ****** Afficher les valeurs ******
          datalabels: {
            anchor: "end",
            align: "top",
            color: "#000",
            backgroundColor: "#d1fae5",
            borderRadius: 3,
            padding: 4,
            font: { size: 12, weight: "bold" },
            formatter: value => value + " %"
          }
        },

        scales: {
          x: { title: { display: true, text: "Temps" } },
          y: {
            title: { display: true, text: "Humidité (%)" },
            min: 0,
            max: 100
          }
        }
      }
    });
  } catch (err) {
    console.error("Erreur:", err);
  }
}
