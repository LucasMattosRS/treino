const texts = {
  easy: [
    'const name = "Lucas"; const age = 20; console.log("Ola, " + name); if (age >= 18) { console.log("Maior de idade"); }',
    'let count = 0; for (let i = 0; i < 10; i++) { count += i; } console.log(count); const isEven = count % 2 === 0;',
    'const colors = ["red", "green", "blue"]; colors.forEach((c) => { console.log(c); }); const first = colors[0];',
    'function sum(a, b) { return a + b; } const result = sum(5, 3); console.log(result); const double = (n) => n * 2;',
    '<div class="card"> <h2>Title</h2> <p>Description here</p> <button class="btn">Click me</button> </div>',
    'body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }',
  ],
  medium: [
    'const users = [{name: "Ana", age: 25}, {name: "Bob", age: 30}]; const names = users.map((u) => u.name); const adults = users.filter((u) => u.age >= 18);',
    'async function fetchData(url) { const response = await fetch(url); if (!response.ok) { throw new Error("HTTP error: " + response.status); } return response.json(); }',
    'document.querySelector(".btn").addEventListener("click", (e) => { e.preventDefault(); const input = document.getElementById("email"); if (input.value.includes("@")) { submit(input.value); } });',
    '.container { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; padding: 20px; } .card { border-radius: 12px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }',
    'const [count, setCount] = useState(0); useEffect(() => { document.title = `Count: ${count}`; return () => { console.log("cleanup"); }; }, [count]);',
    'app.get("/api/users/:id", async (req, res) => { try { const user = await User.findById(req.params.id); if (!user) return res.status(404).json({error: "Not found"}); res.json(user); } catch (err) { res.status(500).json({error: err.message}); } });',
  ],
  hard: [
    'function debounce<T extends (...args: any[]) => void>(fn: T, delay: number): T { let timer: ReturnType<typeof setTimeout>; return ((...args: Parameters<T>) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); }) as T; }',
    'type DeepPartial<T> = { [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]; }; interface Config { db: { host: string; port: number; }; cache: { ttl: number; }; } const update = (cfg: DeepPartial<Config>) => {};',
    'const pipe = (...fns: Function[]) => (x: any) => fns.reduce((v, f) => f(v), x); const process = pipe(trim, toLowerCase, (s: string) => s.split(" "), (arr: string[]) => arr.filter(Boolean), (arr: string[]) => [...new Set(arr)]);',
    'class EventEmitter { private listeners: Map<string, Set<Function>> = new Map(); on(event: string, fn: Function) { if (!this.listeners.has(event)) this.listeners.set(event, new Set()); this.listeners.get(event)!.add(fn); } emit(event: string, ...args: any[]) { this.listeners.get(event)?.forEach((fn) => fn(...args)); } }',
    '@keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } } .animated-bg { background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab); background-size: 400% 400%; animation: gradient 15s ease infinite; }',
    'const useLocalStorage = <T>(key: string, initial: T): [T, (v: T) => void] => { const [value, setValue] = useState<T>(() => { const stored = localStorage.getItem(key); return stored ? JSON.parse(stored) : initial; }); useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]); return [value, setValue]; };',
  ],
};

const explanations = {
  easy: [
    "Variaveis e condicional: cria duas variaveis (nome e idade), concatena string com +, e usa if para checar se idade >= 18.",
    "Loop for e operador modulo: um for de 0 a 9 acumula a soma em count. Depois % 2 === 0 checa se o resultado e par.",
    "Array e forEach: cria um array de cores, percorre cada item com forEach (callback com arrow function), e acessa o primeiro item com indice [0].",
    "Funcoes: declara uma funcao tradicional com return, chama ela com argumentos, e cria uma arrow function que dobra um numero.",
    "HTML estrutural: um card com hierarquia de tags - div container, h2 para titulo, p para texto, button para acao. Classes CSS para estilizacao.",
    "CSS Flexbox: reseta margens, usa display flex para centralizar conteudo horizontal e verticalmente. min-height: 100vh ocupa a tela toda.",
  ],
  medium: [
    "Array de objetos + map/filter: cria uma lista de usuarios, map extrai so os nomes, filter retorna apenas os maiores de idade. Ambos retornam novos arrays sem mutar o original.",
    "Async/await + fetch API: funcao assincrona que faz requisicao HTTP. await pausa ate a resposta chegar. Checa response.ok e lanca erro se falhar. .json() converte a resposta.",
    "DOM + eventos: querySelector busca elemento, addEventListener escuta cliques, preventDefault impede comportamento padrao. Valida email checando se contem @ antes de enviar.",
    "CSS Grid responsivo: repeat(auto-fit, minmax(300px, 1fr)) cria colunas que se ajustam automaticamente. Cada coluna tem no minimo 300px. gap define espaco entre itens. box-shadow cria sombra.",
    "React Hooks: useState guarda estado reativo, useEffect roda efeitos colaterais quando count muda. A funcao de retorno do useEffect e o cleanup que roda antes do proximo efeito.",
    "Express.js REST API: define rota GET com parametro dinamico :id. async/await busca usuario no banco. Retorna 404 se nao achar, 500 se der erro. try/catch trata excecoes.",
  ],
  hard: [
    "Generics + debounce: funcao generica TypeScript que atrasa execucao. clearTimeout cancela a chamada anterior. setTimeout agenda nova execucao. ReturnType e Parameters extraem tipos automaticamente.",
    "Tipos utilitarios TypeScript: DeepPartial torna todas as propriedades opcionais recursivamente usando mapped types. [P in keyof T] itera sobre cada chave. O ternario checa se e objeto para aplicar recursao.",
    "Pipe/compose funcional: pipe encadeia funcoes da esquerda pra direita usando reduce. Cada funcao recebe o resultado da anterior. Set remove duplicatas. filter(Boolean) remove strings vazias.",
    "Classe EventEmitter: padrao Observer/PubSub. Map armazena evento -> Set de listeners. on() registra callbacks. emit() dispara todos os listeners de um evento com spread args. O ! afirma non-null.",
    "CSS animation: @keyframes define 3 estados de gradiente (0%, 50%, 100%). background-size: 400% 400% cria area maior que o elemento. animation move a posicao do background infinitamente.",
    "Custom Hook React: useLocalStorage sincroniza estado com localStorage. Generics <T> permite qualquer tipo. useState com funcao inicializadora le do storage. useEffect salva quando o valor muda.",
  ],
};

let currentText = "";
let currentIndex = 0;
let charIndex = 0;
let errorCount = 0;
let totalTyped = 0;
let isRunning = false;
let timerInterval = null;
let timeLeft = 60;
let startTime = null;

const textDisplay = document.getElementById("textDisplay");
const inputArea = document.getElementById("inputArea");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const errorsEl = document.getElementById("errors");
const restartBtn = document.getElementById("restartBtn");
const difficultySelect = document.getElementById("difficulty");
const timeSelect = document.getElementById("timeSelect");
const resultModal = document.getElementById("resultModal");
const finalWpm = document.getElementById("finalWpm");
const finalAccuracy = document.getElementById("finalAccuracy");
const finalChars = document.getElementById("finalChars");
const finalErrors = document.getElementById("finalErrors");
const playAgainBtn = document.getElementById("playAgainBtn");
const explanationText = document.getElementById("explanationText");

function getRandomText() {
  const difficulty = difficultySelect.value;
  const options = texts[difficulty];
  currentIndex = Math.floor(Math.random() * options.length);
  updateExplanation();
  return options[currentIndex];
}

function updateExplanation() {
  const difficulty = difficultySelect.value;
  explanationText.textContent = explanations[difficulty][currentIndex];
}

function renderText() {
  textDisplay.innerHTML = "";
  for (let i = 0; i < currentText.length; i++) {
    const span = document.createElement("span");
    span.classList.add("char");
    span.textContent = currentText[i];

    if (i < charIndex) {
      span.classList.add("correct");
    } else if (i === charIndex) {
      span.classList.add("current");
    } else {
      span.classList.add("pending");
    }

    textDisplay.appendChild(span);
  }
}

function startTimer() {
  startTime = Date.now();
  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;

    if (timeLeft <= 10) {
      timerEl.style.color = "#f87171";
    }

    updateWPM();

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function updateWPM() {
  if (!startTime) return;
  const elapsedMinutes = (Date.now() - startTime) / 60000;
  if (elapsedMinutes === 0) return;
  const wordsTyped = charIndex / 5;
  const wpm = Math.round(wordsTyped / elapsedMinutes);
  wpmEl.textContent = wpm;
}

function updateAccuracy() {
  if (totalTyped === 0) {
    accuracyEl.textContent = "100";
    return;
  }
  const accuracy = Math.round(((totalTyped - errorCount) / totalTyped) * 100);
  accuracyEl.textContent = Math.max(0, accuracy);
}

function endGame() {
  clearInterval(timerInterval);
  isRunning = false;
  inputArea.disabled = true;

  const elapsedMinutes = (Date.now() - startTime) / 60000;
  const wordsTyped = charIndex / 5;
  const wpm = Math.round(wordsTyped / elapsedMinutes);
  const accuracy = totalTyped > 0
    ? Math.max(0, Math.round(((totalTyped - errorCount) / totalTyped) * 100))
    : 100;

  finalWpm.textContent = wpm;
  finalAccuracy.textContent = accuracy;
  finalChars.textContent = charIndex;
  finalErrors.textContent = errorCount;

  resultModal.classList.remove("hidden");
}

function resetGame() {
  clearInterval(timerInterval);
  isRunning = false;
  charIndex = 0;
  errorCount = 0;
  totalTyped = 0;
  startTime = null;
  timeLeft = parseInt(timeSelect.value);

  timerEl.textContent = timeLeft;
  timerEl.style.color = "";
  wpmEl.textContent = "0";
  accuracyEl.textContent = "100";
  errorsEl.textContent = "0";

  inputArea.value = "";
  inputArea.disabled = false;
  inputArea.focus();

  resultModal.classList.add("hidden");

  currentText = getRandomText();
  renderText();
}

function handleInput(e) {
  const inputValue = inputArea.value;

  if (!isRunning && inputValue.length > 0) {
    isRunning = true;
    startTimer();
  }

  if (!isRunning && inputValue.length === 0) return;

  const lastChar = inputValue[inputValue.length - 1];
  const expectedChar = currentText[charIndex];

  if (e.inputType === "deleteContentBackward") {
    return;
  }

  totalTyped++;

  if (lastChar === expectedChar) {
    charIndex++;
  } else {
    errorCount++;
    errorsEl.textContent = errorCount;

    const chars = textDisplay.querySelectorAll(".char");
    if (chars[charIndex]) {
      chars[charIndex].classList.remove("current");
      chars[charIndex].classList.add("incorrect");
      setTimeout(() => {
        chars[charIndex]?.classList.remove("incorrect");
        renderText();
      }, 300);
    }
  }

  updateAccuracy();

  inputArea.value = "";

  if (charIndex >= currentText.length) {
    currentText = getRandomText();
    charIndex = 0;
  }

  renderText();
}

inputArea.addEventListener("input", handleInput);

inputArea.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    e.preventDefault();
    resetGame();
  }
});

restartBtn.addEventListener("click", resetGame);
playAgainBtn.addEventListener("click", resetGame);

difficultySelect.addEventListener("change", resetGame);
timeSelect.addEventListener("change", resetGame);

resetGame();
