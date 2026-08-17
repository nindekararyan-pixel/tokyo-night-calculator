// ---- state ----
const STORE_KEY = "tn-calc-state";

let curr = "0";
let prev = "";
let op = null;
let overwrite = true;

const currEl = document.getElementById("currOp");
const prevEl = document.getElementById("prevOp");
const opBtns = document.querySelectorAll(
    ".key--op"
);

function saveState() {
    const state = { curr, prev, op, overwrite };
    try {
        localStorage.setItem(
            STORE_KEY, JSON.stringify(state)
        );
    } catch (e) {
        // storage unavailable (private mode, etc) — ignore
    }
}

function loadState() {
    try {
        const raw = localStorage.getItem(STORE_KEY);
        if (!raw) return;
        const s = JSON.parse(raw);
        curr = s.curr ?? "0";
        prev = s.prev ?? "";
        op = s.op ?? null;
        overwrite = s.overwrite ?? true;
    } catch (e) {
        // corrupted or unavailable — fall back to defaults
    }
}

function fmt(n) {
    if (n === "") return "";
    if (n === "Error") return n;
    const num = parseFloat(n);
    if (Number.isNaN(num)) return n;
    if (Math.abs(num) > 1e12) {
        return num.toExponential(4);
    }
    const parts = n.toString().split(".");
    parts[0] = parts[0].replace(
        /\B(?=(\d{3})+(?!\d))/g, ","
    );
    return parts.join(".");
}

function render() {
    currEl.textContent = fmt(curr);
    prevEl.textContent = prev
        ? `${fmt(prev)} ${opSymbol(op)}`
        : "\u00A0";
    saveState();
}

function opSymbol(o) {
    return { "/": "÷", "*": "×", "-": "−", "+": "+" }[o]
        || "";
}

function bump() {
    currEl.classList.remove("pulse");
    void currEl.offsetWidth;
    currEl.classList.add("pulse");
}

function inputNum(d) {
    if (curr === "Error") { clearAll(); }
    if (overwrite) {
        curr = d === "." ? "0." : d;
        overwrite = false;
        return;
    }
    if (d === "." && curr.includes(".")) return;
    if (curr === "0" && d !== ".") {
        curr = d;
    } else {
        curr += d;
    }
}

function clearAll() {
    curr = "0";
    prev = "";
    op = null;
    overwrite = true;
    setActiveOp(null);
    try {
        localStorage.removeItem(STORE_KEY);
    } catch (e) {
        // ignore
    }
}

function toggleSign() {
    if (curr === "0") return;
    curr = curr.startsWith("-")
        ? curr.slice(1)
        : "-" + curr;
}

function toPercent() {
    curr = (parseFloat(curr) / 100).toString();
}

function compute(a, b, o) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (o) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/":
            if (b === 0) return "Error";
            return a / b;
        default: return b;
    }
}

function setActiveOp(o) {
    opBtns.forEach((b) => {
        b.classList.toggle(
            "is-active", b.dataset.op === o
        );
    });
}

function chooseOp(o) {
    if (curr === "Error") return;
    if (op && !overwrite) {
        const r = compute(prev, curr, op);
        curr = r.toString();
    }
    prev = curr;
    op = o;
    overwrite = true;
    setActiveOp(o);
}

function equals() {
    if (op === null || overwrite) return;
    const r = compute(prev, curr, op);
    curr = r.toString();
    prev = "";
    op = null;
    overwrite = true;
    setActiveOp(null);
}

document
    .querySelector(".calc__grid")
    .addEventListener("click", (e) => {
        const btn = e.target.closest(".key");
        if (!btn) return;

        if (btn.dataset.num !== undefined) {
            inputNum(btn.dataset.num);
        } else if (btn.dataset.op) {
            chooseOp(btn.dataset.op);
        } else if (btn.dataset.action === "clear") {
            clearAll();
        } else if (btn.dataset.action === "sign") {
            toggleSign();
        } else if (btn.dataset.action === "percent") {
            toPercent();
        } else if (btn.dataset.action === "decimal") {
            inputNum(".");
        } else if (btn.dataset.action === "equals") {
            equals();
        }
        render();
        bump();
    });

// keyboard support
window.addEventListener("keydown", (e) => {
    const k = e.key;
    if (/^[0-9]$/.test(k)) inputNum(k);
    else if (k === ".") inputNum(".");
    else if (["+", "-", "*", "/"].includes(k)) {
        chooseOp(k);
    } else if (k === "Enter" || k === "=") {
        e.preventDefault();
        equals();
    } else if (k === "Backspace") {
        curr = curr.length > 1
            ? curr.slice(0, -1)
            : "0";
    } else if (k === "Escape") {
        clearAll();
    } else {
        return;
    }
    render();
    bump();
});

loadState();
setActiveOp(op);
render();

// ---- magnetic buttons ----
const MAX_PULL = 10;
const RADIUS = 70;

document.querySelectorAll(".key").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        const pull = Math.min(dist, RADIUS) / RADIUS;
        const tx = (dx / dist || 0) * MAX_PULL * pull;
        const ty = (dy / dist || 0) * MAX_PULL * pull;
        btn.style.transform =
            `translate(${tx}px, ${ty}px)`;
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0, 0)";
    });
});

// subtle whole-calc tilt toward cursor
const calc = document.getElementById("calc");

calc.addEventListener("mousemove", (e) => {
    const r = calc.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    calc.style.transform =
        `rotateY(${px * 4}deg) rotateX(${-py * 4}deg)`;
});

calc.addEventListener("mouseleave", () => {
    calc.style.transform = "rotateY(0) rotateX(0)";
});

document.body.style.perspective = "1000px";
calc.style.transformStyle = "preserve-3d";
calc.style.transition = "transform 0.3s ease";