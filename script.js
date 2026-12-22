const table = document.createElement("table");
table.setAttribute("class", "tbl");

for (let i = 0; i < 7; i++) {
  const tr = document.createElement("tr");
  for (let j = 0; j < 7; j++) {
    const td = document.createElement("td");
    if ((i + j) % 2 == 0) {
      td.classList.add("black-board");
      tr.append(td);
    } else {
      td.classList.add("white-board");
      tr.append(td);
    }
  }
  table.appendChild(tr);
}

document.body.prepend(table);
