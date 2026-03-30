document.addEventListener("DOMContentLoaded", function () {
  //* selecting elements
  const inputAmountEl = document.getElementById("amount");
  const inputRateEl = document.getElementById("rate");
  const inputTermEl = document.getElementById("term");
  const monthlyPaymentEl = document.getElementById("monthlyPayment");
  const totalInterestEl = document.getElementById("totalInterest");
  const totalPaymentEl = document.getElementById("totalPayment");
  const buttonEl = document.querySelector("button");

  buttonEl.addEventListener("click", function () {
    const Principal = parseFloat(inputAmountEl.value);
    const Interest = parseFloat(inputRateEl.value) / 100 / 12;
    const Time = parseFloat(inputTermEl.value) * 12;

    //* Check if the number is valid
    if (isNaN(Principal) || isNaN(Interest) || isNaN(Time)) {
      alert("Enter a valid number");
      return;
    }

    //* loan calculation logic
    const x = Math.pow(1 + Interest, Time);
    const monthly = (Principal * x * Interest) / (x - 1);

    //* check if the monthly payment is a finite number
    if (isFinite(monthly)) {
      //* calc total payment and total interest
      const total = monthly * Time;
      const totalInterest = total - Principal;
      //* animate the values
      animateValue(monthlyPaymentEl, 0, monthly, 1000);
      animateValue(totalPaymentEl, 0, total, 1000);
      animateValue(totalInterestEl, 0, totalInterest, 1000);
    }
  });

  //* animation
  function animateValue(element, start, end, duration) {
    const startTime = performance.now();

    function updateValue(currentTime) {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const currentValue = Math.floor(start + (end - start) * progress);
      element.textContent = `Rp${currentValue.toLocaleString()}`;

      if (progress < 1) {
        requestAnimationFrame(updateValue);
      }
    }
    requestAnimationFrame(updateValue);
  }
});
