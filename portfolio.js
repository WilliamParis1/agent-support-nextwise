const search = document.querySelector('input');
const sort = document.querySelector('select');
const format = new Intl.NumberFormat('fr-FR', {minimumFractionDigits:2, maximumFractionDigits:2});
const money = n => format.format(n) + ' €';
const signed = n => (n > 0 ? '+' : '') + format.format(n);
const tone = n => n < 0 ? 'loss' : 'gain';
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '');

function render() {
  const key = Number(sort.value);
  const rows = positions.filter(([name]) => normalize(name).includes(normalize(search.value.trim())));
  rows.sort((a,b) => key ? Math.sign(key)*(b[Math.abs(key)]-a[Math.abs(key)]) : a[0].localeCompare(b[0],'fr'));
  document.querySelector('#count').textContent = rows.length ? rows.length + (rows.length === 1 ? ' position' : ' positions') : 'Aucun résultat';
  document.querySelector('tbody').innerHTML = rows.map(([name,price,change,qty,cost,value,profit,rate]) => {
    const weight = value / 203546.82 * 100;
    return `<tr><td>${name}</td><td>${qty}</td><td>${money(cost)}</td>
      <td>${money(price)}<small class="${tone(change)}">${signed(change)} %</small></td>
      <td>${money(value)}</td><td>${format.format(weight)} %</td>
      <td class="${tone(profit)}">${signed(profit)} €<small>${signed(rate)} %</small></td></tr>`;
  }).join('');
}
search.addEventListener('input',render);
sort.addEventListener('change',render);
render();
