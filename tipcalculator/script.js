function calculateTip() {
  const bill = parseFloat(document.getElementById("billAmount").value);
  const tipPercent = parseFloat(document.getElementById("tipPercentage").value);
  if (isNaN(bill) || isNaN(tipPercent) || bill < 0 || tipPercent < 0) {
    alert("Please enter valid positive numbers!");
    return;
  }
  const tipAmount = bill * (tipPercent / 100);
  const totalBill = bill + tipAmount;
  document.getElementById("tipAmount").textContent = `$${tipAmount.toFixed(2)}`;
  document.getElementById("totalBill").textContent = `$${totalBill.toFixed(2)}`;
}
