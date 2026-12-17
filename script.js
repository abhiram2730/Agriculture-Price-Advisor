function checkAdvice() {
  let today = Number(document.getElementById("todayPrice").value);
  let future = Number(document.getElementById("futurePrice").value);
  let cost = Number(document.getElementById("cost").value);

  let holdProfit = future - cost;
  let difference = holdProfit - today;

  if (holdProfit > today) {
    document.getElementById("result").innerText =
      "Advice: HOLD your crop. You can earn Rs. " + difference + " more after costs.";
  } else {
    document.getElementById("result").innerText =
      "Advice: SELL TODAY. Holding will not cover your storage and transport costs.";
  }
}
