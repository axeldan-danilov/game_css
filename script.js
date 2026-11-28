const cells = [...document.querySelectorAll('#board td')];
const status = document.getElementById('status');
const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let turn = 'X', playing = true;
const names = { X: 'Игрок 1', O: 'Игрок 2' };

// Проверка победы — 2 строки
const isWin = () => wins.some(line =>
    line.every(i => cells[i].textContent === turn));

// Читаем имя из формы (атрибуты name и value)
document.getElementById('players').onsubmit = e => {
    e.preventDefault();
    names.X = e.target.p1.value || 'Игрок 1';
    names.O = e.target.p2.value || 'Игрок 2';
};

cells.forEach(cell => cell.onclick = () => {
    if (!playing || cell.textContent) return; // игра идёт и клетка пуста
    cell.textContent = turn;
    cell.className = turn.toLowerCase();     // класс x или o для CSS

    if (isWin()) {
        status.textContent = `🏆 ${names[turn]} (${turn}) победил!`;
        playing = false;
    } else if (cells.every(c => c.textContent)) {
        status.textContent = '🤝 Ничья!';
        playing = false;
    } else {
        turn = turn === 'X' ? 'O' : 'X';
        status.textContent = `Ход: ${names[turn]} (${turn})`;
    }
});

document.getElementById('reset').onclick = () => {
    cells.forEach(c => { c.textContent = ''; c.className = ''; });
    turn = 'X';
    playing = true;
    status.textContent = `Ход: ${names.X} (X)`;
};