document.getElementById('myButton').addEventListener('click', async () => {
  const val = document.getElementById('amount').value;
  const from=document.getElementById('from-currency-choice').value
  const to=document.getElementById('to-currency-choice').value


if (!val || !from || !to) {
  document.getElementById('out').innerText = "Please fill in all fields";
  return;
}
if (from === to) {
  document.getElementById('out').innerText = "Please choose two different currencies.";
  return;
}
if (val<0) {
  document.getElementById('out').innerText = "Don't fill negative amount";
  return;
}
//     const  res = await fetch(
//   `https://api.frankfurter.app/latest?amount=${val}&from=${from}&to=${to}`
// );
// const result = await res.json();
// document.getElementById('out').innerText=result
//   func();
// document.getElementById('out').innerText=result
try {
    // 2. Await the fetch call
    // const res = await fetch(
    //   `https://api.frankfurter.app/latest?amount=${val}&from=${from}&to=${to}`
    // );
    
    // // 3. Await the JSON parsing
    // const result = await res.json();

    // // 4. Target the specific converted value from the response object
    // // The API structure looks like: { amount: 10, base: 'USD', date: '...', rates: { EUR: 9.20 } }
    // const convertedAmount = result.rates[to];
const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
const result = await res.json();

// This API returns all rates relative to the 'from' currency
const rate = result.rates[to];
const convertedAmount = (val * rate).toFixed(2);

document.getElementById('out').innerText = `${val} ${from} = ${convertedAmount} ${to}`;
    // 5. Update the UI inside the proper sequence
    document.getElementById('out').innerText = `${val} ${from} = ${convertedAmount} ${to}`;

  } catch (error) {
    console.error("Error fetching currency data:", error);
    document.getElementById('out').innerText = "Failed to fetch conversion.";
  }

  console.log(12) // Prints exactly what is in the box right now
});

