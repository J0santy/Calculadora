// --- Elementos de la calculadora ---
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultSpan = document.getElementById('calcResult');

// Funciones auxiliares de la calculadora
function getNumbers() {
    let a = parseFloat(num1Input.value);
    let b = parseFloat(num2Input.value);
    return { a, b };
}

function showError(msg) {
    resultSpan.innerText = msg;
    resultSpan.style.color = "#b91c1c";
    setTimeout(() => {
        if (resultSpan.innerText === msg) {
            resultSpan.style.color = "#0c4e6e";
        }
    }, 1800);
}

function showSuccess(value) {
    resultSpan.innerText = value;
    resultSpan.style.color = "#0c4e6e";
}

function computeFactorial(n) {
    if (isNaN(n)) return null;
    if (!Number.isInteger(n) || n < 0) return null;
    if (n === 0) return 1;
    let fact = 1;
    for (let i = 2; i <= n; i++) {
        fact *= i;
        if (!isFinite(fact)) break;
    }
    return fact;
}

// Operaciones
function sumar() {
    const { a, b } = getNumbers();
    if (isNaN(a) || isNaN(b)) return showError("❌ Ambos números deben ser válidos");
    showSuccess(a + b);
}

function restar() {
    const { a, b } = getNumbers();
    if (isNaN(a) || isNaN(b)) return showError("❌ Datos inválidos");
    showSuccess(a - b);
}

function multiplicar() {
    const { a, b } = getNumbers();
    if (isNaN(a) || isNaN(b)) return showError("❌ Valores incorrectos");
    showSuccess(a * b);
}

function dividir() {
    let { a, b } = getNumbers();
    if (isNaN(a) || isNaN(b)) return showError("❌ Números no válidos");
    if (b === 0) return showError("⚠️ División entre cero (no definida)");
    showSuccess(a / b);
}

function potencia() {
    let { a, b } = getNumbers();
    if (isNaN(a) || isNaN(b)) return showError("❌ Base o exponente inválido");
    let result = Math.pow(a, b);
    if (!isFinite(result)) return showError("⚠️ Resultado demasiado grande (infinito)");
    showSuccess(result);
}

function factorial() {
    let rawValue = num1Input.value;
    let number = parseFloat(rawValue);
    if (isNaN(number)) return showError("❌ El primer número (A) debe ser un valor numérico");
    if (!Number.isInteger(number)) return showError("⚠️ Factorial solo válido para números enteros (A entero)");
    if (number < 0) return showError("❌ Factorial no definido para números negativos");
    const factResult = computeFactorial(number);
    if (factResult === null) showError("❌ Error en cálculo factorial");
    else showSuccess(factResult);
}

// --- Navegación entre páginas ---
const calcPage = document.getElementById('calculatorPage');
const agePage = document.getElementById('agePage');
const goToAgeBtn = document.getElementById('goToAgeBtn');
const backToCalcBtn = document.getElementById('backToCalculatorBtn');

function showAgePage() {
    calcPage.style.display = 'none';
    agePage.style.display = 'block';
}

function showCalculatorPage() {
    agePage.style.display = 'none';
    calcPage.style.display = 'block';
}

if (goToAgeBtn) goToAgeBtn.addEventListener('click', showAgePage);
if (backToCalcBtn) backToCalcBtn.addEventListener('click', showCalculatorPage);

// --- Lógica de edad ---
const birthInput = document.getElementById('birthDate');
const ageResultSpan = document.getElementById('ageResult');
const calcAgeBtn = document.getElementById('calculateAgeBtn');

function calcularEdadExacta(fechaNacimientoStr) {
    if (!fechaNacimientoStr) return null;
    const birthDate = new Date(fechaNacimientoStr);
    if (isNaN(birthDate.getTime())) return null;
    const today = new Date();
    let edad = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) edad--;
    return edad;
}

function mostrarEdad() {
    const fechaRaw = birthInput.value;
    if (!fechaRaw) {
        ageResultSpan.innerText = "⚠️ Por favor selecciona una fecha de nacimiento";
        ageResultSpan.style.color = "#b91c1c";
        return;
    }
    const edad = calcularEdadExacta(fechaRaw);
    if (edad === null || isNaN(edad)) {
        ageResultSpan.innerText = "📅 Fecha inválida, intente de nuevo";
        ageResultSpan.style.color = "#b91c1c";
        return;
    }
    if (edad < 0) {
        ageResultSpan.innerText = "🔮 Fecha futura no válida. Ingresa una fecha anterior a hoy.";
        ageResultSpan.style.color = "#b91c1c";
        return;
    }
    if (edad === 0) ageResultSpan.innerText = `🎉 Menor de 1 año (recién nacido)`;
    else ageResultSpan.innerText = `${edad} años`;
    ageResultSpan.style.color = "#0c4e6e";
}

if (calcAgeBtn) calcAgeBtn.addEventListener('click', mostrarEdad);
if (birthInput) {
    birthInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            mostrarEdad();
        }
    });
}

// Asignar eventos de la calculadora
document.getElementById('btnSum')?.addEventListener('click', sumar);
document.getElementById('btnSub')?.addEventListener('click', restar);
document.getElementById('btnMul')?.addEventListener('click', multiplicar);
document.getElementById('btnDiv')?.addEventListener('click', dividir);
document.getElementById('btnPow')?.addEventListener('click', potencia);
document.getElementById('btnFact')?.addEventListener('click', factorial);