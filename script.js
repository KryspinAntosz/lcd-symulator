let lines = ["", ""]; 
let active = 0;       

function render() {
    [0, 1].forEach(id => { 
        const row = document.getElementById(`row-${id}`);
        row.innerHTML = ""; 
        
        for (let i = 0; i < 16; i++) {
            const cell = document.createElement("div");
            cell.className = "cell";
            
            if (lines[id][i]) cell.innerText = lines[id][i];
            if (id === active && i === lines[id].length) cell.classList.add("blink");
            
            row.appendChild(cell);
        }
    });
}

document.addEventListener("keydown", e => {
    if (e.key.length > 1 && e.key !== "Backspace" && e.key !== "Enter" && !e.key.startsWith("Arrow")) return;

    if (e.key === "Enter" || e.key.startsWith("Arrow")) active = active ? 0 : 1;
    else if (e.key === "Backspace") lines[active] = lines[active].slice(0, -1);
    else if (e.key.length === 1 && lines[active].length < 16) lines[active] += e.key;
    
    render();
});

render();