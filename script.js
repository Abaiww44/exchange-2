let rates;
const flag = code => `https://flagcdn.com/w80/${code.slice(0, 2).toLowerCase()}.png`;

to.innerHTML = from.innerHTML;
to.value = 'USD';

function convert() {
  const rate = rates[to.value] / rates[from.value];
  result.value = (amount.value * rate).toFixed(2);
  info.textContent = `1 ${from.value} = ${rate.toFixed(4)} ${to.value}`;
  fromFlag.src = flag(from.value);
  toFlag.src = flag(to.value);
}

swap.onclick = () => {
  [from.value, to.value] = [to.value, from.value];
  convert();
};

fetch('https://open.er-api.com/v6/latest/USD')
  .then(response => response.json())
  .then(data => { rates = data.rates; convert(); });
