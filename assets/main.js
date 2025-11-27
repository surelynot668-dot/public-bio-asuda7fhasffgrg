console.log("%c hi ", "background:#000;color:#D2B48C;padding:10px 5px;border-radius:2px;font-family:monospace;");

fetch('./assets/ascii.txt')
    .then(r => r.text())
    .then(t => document.getElementById('ascii-art').textContent = t);