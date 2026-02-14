let myleads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.querySelector("#delete-btn")
const tabbtn = document.getElementById("tab-btn")
const leadsfromlocalstorage = JSON.parse(localStorage.getItem("myleads"))
if(leadsfromlocalstorage){
  myleads = leadsfromlocalstorage
  render(myleads)
}
tabbtn.addEventListener("click",function(){
chrome.tabs.query({active:true,currentWindow : true},function(tabs){
  myleads.push(tabs[0].url)
  localStorage.setItem("myleads",JSON.stringify(myleads))
  render(myleads)
})
})
deleteBtn.addEventListener("dblclick",function(){
  localStorage.clear()
  myleads = []
  render(myleads)
})

inputBtn.addEventListener("click",function(){
  myleads.push(inputEl.value)
  inputEl.value =""
  localStorage.setItem("myleads",JSON.stringify(myleads))
  render(myleads)
})
function render(leads){
  let lisItems = ""
for(let i=0;i<leads.length;i++){
  const li =document.createElement("li")
  lisItems += `<li>
  <a target = '_blank' href= '${leads[i]}'>${leads[i]}</a>
  </li>`
}
ulEl.innerHTML = lisItems
}