/* Bubbling */
document.getElementById("child").addEventListener("click", () => {
  alert("Child Click");
});

document.getElementById("parent").addEventListener("click", () => {
  alert("Parent Click");
});

/* Capturing */
document.getElementById("parent").addEventListener("click", () => {
  console.log("Capturing Parent");
}, true);

/* Stop Propagation */
document.getElementById("child").addEventListener("click", (e) => {
  e.stopPropagation();
});

/* Event Delegation */
document.getElementById("list").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    alert(e.target.innerText);
  }
});

function addItem() {
  let li = document.createElement("li");
  li.innerText = "New Item";
  document.getElementById("list").appendChild(li);
}

/* Prevent Default */
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Form stopped!");
});

/* Debounce */
let timer;
document.getElementById("search").addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    console.log("Search triggered");
  }, 500);
});

/* Throttle Scroll */
let last = 0;
document.getElementById("scrollBox").addEventListener("scroll", () => {
  let now = Date.now();
  if (now - last > 500) {
    console.log("Scroll event");
    last = now;
  }
});

/* Drag & Drop */
let drop = document.getElementById("drop");

drop.addEventListener("dragover", (e) => e.preventDefault());

drop.addEventListener("drop", (e) => {
  e.preventDefault();
  alert("File dropped!");
});

/* Modal */
function openModal() {
  document.getElementById("modal").style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

drop.addEventListener("dragenter", () => {
  drop.classList.add("dragover");
});

drop.addEventListener("dragleave", () => {
  drop.classList.remove("dragover");
});