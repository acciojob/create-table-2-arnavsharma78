function createTable() {
    //Write your code here
  const rowInput = prompt('Input number of rows');
  const colInput = prompt('Input number of columns');

  if (rowInput === null || colInput === null) {
    return;
  }

  const trimmedRows = rowInput.trim();
  const trimmedCols = colInput.trim();

  if (trimmedRows === '' || trimmedCols === '') {
    return;
  }

  const rn = Number(trimmedRows);
  const cn = Number(trimmedCols);

  if (Number.isNaN(rn) || Number.isNaN(cn)) {
    return;
  }

  if (rn <= 0 || cn <= 0) {
    alert('Please enter positive numbers greater than 0 for rows and columns.');
    return;
  }

  const table = document.getElementById('myTable');
  table.innerHTML = '';

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < rn; i++) {
    const row = document.createElement('tr');
    for (let j = 0; j < cn; j++) {
      const cell = document.createElement('td');
      cell.textContent = `Row-${i} Column-${j}`;
      row.appendChild(cell);
    }
    fragment.appendChild(row);
  }

  table.appendChild(fragment);
}
