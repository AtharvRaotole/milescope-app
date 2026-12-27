(function () {
  const slider = document.getElementById("weekly-miles");
  const weeklyValue = document.getElementById("weekly-miles-value");
  const yearlyMiles = document.getElementById("yearly-miles");
  const yearlyDeduction = document.getElementById("yearly-deduction");
  const rate = 0.76;

  if (!slider || !weeklyValue || !yearlyMiles || !yearlyDeduction) return;

  const milesFormat = new Intl.NumberFormat("en-US");
  const moneyFormat = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  function update() {
    const weekly = Number(slider.value);
    const yearly = weekly * 52;
    weeklyValue.textContent = milesFormat.format(weekly) + " mi";
    yearlyMiles.textContent = milesFormat.format(yearly) + " mi";
    yearlyDeduction.textContent = moneyFormat.format(yearly * rate);
  }

  slider.addEventListener("input", update);
  update();
})();
