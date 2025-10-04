const form = document.getElementById("request_form");
const table = document.getElementById("table");
const input = document.getElementById("y");


function validateY() {
  const numberValue = parseFloat(input.value);

  input.setCustomValidity('');

  if (isNaN(numberValue) || numberValue < -5 || numberValue > 5) {
    input.setCustomValidity('Пожалуйста, введите число от -5 до 5.');
  }

  if (!input.checkValidity()) {
    input.reportValidity();
    return false;
  }

  return true;
}

function parseTime(isoString) {
  if (!isoString || typeof isoString !== 'string') {
    return "Нет данных";
  }
  
  try {
    if (isoString.includes('T')) {
      let [year, month, day] = isoString.split('T')[0].split('-');
      let time = isoString.split('T')[1].split('.')[0];
      return `${day}.${month}, ${year}. ${time}`
    } else if (isoString.includes(' ')) {
      // 2025-10-03 01:30:00:000
      let [date, time] = isoString.split(' ');
      let [year, month, day] = date.split('-');
      return `${day}.${month}, ${year}. ${time}`
    } else {
      return isoString;
    }
  } catch (error) {
    console.error("Ошибка парсинга времени:", error, "Строка:", isoString);
    return "Ошибка времени";
  }
}

function getFields(event) {
  event.preventDefault();
  if (!validateY()) return;

  const formData = new FormData(document.querySelector('form'));
  let x = formData.get("x");
  let y = formData.get("y");
  let r = formData.get("r");

  console.log("Отправляем данные:", {x, y, r});

  const url = `/fcgi-bin/back.jar`;
  const xhr = new XMLHttpRequest();

  xhr.onload = function () {
    if (xhr.status === 200) {
      try {
        const response = JSON.parse(xhr.responseText);
        let inarea = response.inArea;
        let time = response.time
        localStorage.setItem(`key-${localStorage.length + 1}`, `${x};${y};${r};${inarea};${time}`);
        redraw_canvas(x, y, r, inarea);
        addRowToTable(x, y, r, inarea, time);
        console.log("Данные получены от сервера и добавлены в таблицу");
      } catch (error) {
        console.error("Ошибка при парсинге JSON:", error);
        let inarea = checkPointInArea(parseFloat(x), parseFloat(y), parseFloat(r));
        let time = new Date().toISOString();
        localStorage.setItem(`key-${localStorage.length + 1}`, `${x};${y};${r};${inarea};${time}`);
        redraw_canvas(x, y, r, inarea);
        addRowToTable(x, y, r, inarea, time);
      }
    } else {
      console.error("Ошибка сервера. Код состояния:", xhr.status);
      let inarea = checkPointInArea(parseFloat(x), parseFloat(y), parseFloat(r));
      let time = new Date().toISOString();
      localStorage.setItem(`key-${localStorage.length + 1}`, `${x};${y};${r};${inarea};${time}`);
      redraw_canvas(x, y, r, inarea);
      addRowToTable(x, y, r, inarea, time);
    }
  };
  
  xhr.onerror = function () {
    console.error("Произошла ошибка при выполнении запроса.");
    let inarea = checkPointInArea(parseFloat(x), parseFloat(y), parseFloat(r));
    let time = new Date().toISOString();
    localStorage.setItem(`key-${localStorage.length + 1}`, `${x};${y};${r};${inarea};${time}`);
    redraw_canvas(x, y, r, inarea);
    addRowToTable(x, y, r, inarea, time);
  };

  xhr.open('POST', url, true);
  xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
  xhr.send(`x=${x}&y=${y}&r=${r}`);
}

function checkPointInArea(x, y, r) {
  const inFirstQuarter = x > 0 && y > 0 && x*x + y*y <= (r/2)*(r/2);
  const inSecondQuarter = false;
  const inThirdQuarter = x <= 0 && y <= 0 && x >= -r && y >= -r/2;
  
  const inFourthQuarter = x >= 0 && y <= 0 && x <= r/2 && y >= -r && y >= -r + 2*x;
  
  return inFirstQuarter || inSecondQuarter || inThirdQuarter || inFourthQuarter;
}

function addFieldToRow(row, value) {
  let column = document.createElement('p');
  column.innerHTML = value;
  row.appendChild(column);
}

function addRowToTable(x, y, r, inarea, time) {
    let row = document.createElement('div');
    row.className = "table_row";
    if (inarea) row.className += " inarea";
    addFieldToRow(row, x || "N/A");
    addFieldToRow(row, y || "N/A");
    addFieldToRow(row, r || "N/A");
    addFieldToRow(row, (inarea) ? "In area" : "Not in area");
    addFieldToRow(row, parseTime(time));
    table.appendChild(row);
}

function initGraph() {
  if (localStorage.length == 0) return;
  let point = localStorage.getItem(`key-${localStorage.length}`).split(";");
  redraw_canvas(point[0], point[1], point[2], point[3] == 'true')
}

function initTable() {
  for (var i = 1; i <= localStorage.length; i++){
    let key = `key-${i}`;
    let data = localStorage.getItem(key);
    
    if (data && data.trim() !== '') {
      let point = data.split(";");
      if (point.length >= 5) {
        addRowToTable(point[0], point[1], point[2], point[3] == 'true', point[4])
      }
    }
  }
}

function initWeb() {
  initGraph()
  initTable()
}

function clearTable() {
  const children = table.childNodes;
  const childrenToRemove = Array.from(children).slice(2);
  childrenToRemove.forEach(child => child.remove());
  localStorage.clear();
}

document.addEventListener('DOMContentLoaded', function() {
    initWeb();
    input.addEventListener('input', () => input.setCustomValidity(''));
    form.addEventListener('submit', getFields);
});
