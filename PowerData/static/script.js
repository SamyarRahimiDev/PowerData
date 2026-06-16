let timer = null;

const months = [
'فروردین',
'اردیبهشت',
'خرداد',
'تیر',
'مرداد',
'شهریور',
'مهر',
'آبان',
'آذر',
'دی',
'بهمن',
'اسفند'
];

function toggleInput() {

  const area = document.getElementById("inputArea");

  area.style.display =
  area.style.display === "flex"
  ? "none"
  : "flex";
}

async function confirmConnect() {

  const response =
  await fetch("/connect");

  const result =
  await response.json();

  document.getElementById("message")
  .textContent = result.message;
}

function resetConnection() {

  document.getElementById("meterInput").value = "";

  document.getElementById("message").textContent = "";

  document.getElementById("inputArea").style.display = "none";
}

const chart = new Chart(
document.getElementById("energyChart"),
{
  type: "line",

  data: {

    labels: [
      "شنبه",
      "۱‌شنبه",
      "۲‌شنبه",
      "۳‌شنبه",
      "۴‌شنبه",
      "پنج‌شنبه",
      "جمعه"
    ],

    datasets: [{
      label: "مصرف انرژی",

      data: [
        80,
        85,
        90,
        88,
        95,
        92,
        100
      ],

      borderColor: "#2e86de",
      tension: 0.35,
      fill: true
    }]
  },

  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

function updateValues(result) {

  document.getElementById("energyValue")
  .textContent = result.energy;

  document.getElementById("dataValue")
  .textContent = result.data;

  const warn =
  document.getElementById("warningText");

  if(result.warning){

    warn.style.display = "block";
    warn.textContent = result.warning;

  } else {

    warn.style.display = "none";
  }

  const network =
  document.getElementById("networkStatus");

  if(result.status === "قطع شده"){

    network.textContent = "قطع شده";
    network.className =
    "status-inactive blink";

  } else {

    network.textContent = "فعال";
    network.className =
    "status-active";
  }

  chart.data.datasets[0].data[
    chart.data.datasets[0].data.length - 1
  ] = result.energy;

  chart.update();
}

function startConsumption() {

  if(timer) return;

  timer = setInterval(async () => {

    const response =
    await fetch("/consume");

    const result =
    await response.json();

    updateValues(result);

    if(result.status === "قطع شده"){

      clearInterval(timer);
      timer = null;
    }

  },200);
}

async function resetConsumption() {

  const response =
  await fetch("/reset");

  const result =
  await response.json();

  clearInterval(timer);

  timer = null;

  updateValues(result);
}

function setChart(type) {

  if(type === "daily") {

    chart.data.labels =
    ["۰","۴","۸","۱۲","۱۶","۲۰","۲۴"];

    chart.data.datasets[0].data =
    [50,60,75,80,90,95,100];
  }

  else if(type === "weekly") {

    chart.data.labels =
    [
      "شنبه",
      "۱‌شنبه",
      "۲‌شنبه",
      "۳‌شنبه",
      "۴‌شنبه",
      "پنج‌شنبه",
      "جمعه"
    ];

    chart.data.datasets[0].data =
    [80,85,90,88,95,92,100];
  }

  else {

    chart.data.labels = months;

    chart.data.datasets[0].data =
    [100,95,98,90,85,92,88,95,90,80,75,100];
  }

  chart.update();
}