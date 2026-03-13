let totalIncome = 0;
let rentExpense = 0;
let utilitiesExpense = 0;
let groceriesExpense = 0;
let transportExpense = 0;
let entertainmentExpense = 0;
let miscExpense = 0;
let savingsTarget = 0;
let actualSavings = 0;

function addSalary() {
  let salaryInput = document.getElementById("salaryInput");
  let salary = Number(salaryInput.value);
  if (salary > 0) {
    totalIncome = salary;
    updateSummary();
    salaryInput.value = "";
  }
}

function addRent() {
  let input = document.getElementById("rentInput");
  let amount = Number(input.value);
  if (amount > 0) {
    rentExpense = amount;
    updateSummary();
    input.value = "";
  }
}

function addUtilities() {
  let input = document.getElementById("utilitiesInput");
  let amount = Number(input.value);
  if (amount > 0) {
    utilitiesExpense = amount;
    updateSummary();
    input.value = "";
  }
}

function addGroceries() {
  let input = document.getElementById("groceriesInput");
  let amount = Number(input.value);
  if (amount > 0) {
    groceriesExpense = amount;
    updateSummary();
    input.value = "";
  }
}

function addTransport() {
  let input = document.getElementById("transportInput");
  let amount = Number(input.value);
  if (amount > 0) {
    transportExpense = amount;
    updateSummary();
    input.value = "";
  }
}

function addEntertainment() {
  let input = document.getElementById("entertainmentInput");
  let amount = Number(input.value);
  if (amount > 0) {
    entertainmentExpense = amount;
    updateSummary();
    input.value = "";
  }
}

function addMisc() {
  let input = document.getElementById("miscInput");
  let amount = Number(input.value);
  if (amount > 0) {
    miscExpense = amount;
    updateSummary();
    input.value = "";
  }
}

function calculateHousingExpenses() {
  return rentExpense + utilitiesExpense;
}

function calculateLivingExpenses() {
  return groceriesExpense + transportExpense;
}
function calculateOtherExpenses() {
  return entertainmentExpense + miscExpense;
}

function calculateTotalExpenses() {
  return (
    calculateHousingExpenses() +
    calculateLivingExpenses() +
    calculateOtherExpenses()
  );
}

// // Test cases
// addSalary(); // Empty input
// addSalary(-100); // Negative input
// addSalary(5000); // Valid input

// Implementation steps
function addExpense(inputId, expenseVariable) {
  let input = document.getElementById(inputId);
  let amount = Number(input.value);
  if (validateAmount(amount)) {
    expenseVariable = amount;
    updateSummary();
    input.value = "";
  }
}

function setSavingsGoal() {
  let input = document.getElementById("savingsInput");
  let amount = Number(input.value);
  if (amount > 0) {
    savingsTarget = amount;
    updateSummary();
    input.value = "";
  }
}

// Testing function
function testCalculations() {
  console.log("Housing:", calculateHousingExpenses());
  console.log("Total:", calculateTotalExpenses());
}

function updateSummary() {
  document.getElementById("totalIncome").innerHTML = totalIncome;
  document.getElementById("housingExpenses").innerHTML =
    calculateHousingExpenses();
  document.getElementById("livingExpenses").innerHTML =
    calculateLivingExpenses();
  document.getElementById("otherExpenses").innerHTML = calculateOtherExpenses();
  document.getElementById("totalExpenses").innerHTML = calculateTotalExpenses();

  let remainingBudget = totalIncome - calculateTotalExpenses() 
  document.getElementById("remainingBudget").innerHTML =
    remainingBudget;

  document.getElementById("savingsGoal").innerHTML = savingsTarget;

  if (remainingBudget > savingsTarget) {
    actualSavings = savingsTarget;
  } else {
    actualSavings = remainingBudget;
  }
  document.getElementById("actualSavings").innerHTML = actualSavings;

  document.getElementById("yearlyIncome").innerHTML = totalIncome * 12;
  document.getElementById("yearlyExpenses").innerHTML =
    calculateTotalExpenses() * 12;

  document.getElementById("yearlySavings").innerHTML = actualSavings * 12;
}
