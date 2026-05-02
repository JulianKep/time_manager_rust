const { invoke } = window.__TAURI__.core;
const { listen } = window.__TAURI__.event;

/* let greetInputEl;
let greetMsgEl; */

/* async function greet() {
  // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
  greetMsgEl.textContent = await invoke("greet", { name: greetInputEl.value });
} */

async function start(){
  await invoke("start");
  console.log("ello");
}

window.addEventListener("DOMContentLoaded", () => {

  let time_element = document.getElementById("time")

  listen('time_info', (event) => {
    console.log("test343")
    console.log(event.payload)
    time_element.textContent = event.payload;
  })

  /* greetInputEl = document.querySelector("#greet-input");
  greetMsgEl = document.querySelector("#greet-msg"); */

  /* document.querySelector("#greet-form").addEventListener("submit", (e) => {
    e.preventDefault();
    greet();
  }); */

  document.getElementById("start").addEventListener("click", (e) => {
    e.preventDefault();
    start();
  })
});
