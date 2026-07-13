// function handleclick() {
//   const element =   document.getElementById("first");
// 
    
// }

// const element = document.getElementById("first");
// element.onclick = function handleclick(){
//  element.textContent = "strike is coming";

// }

// element.onclick = function handleclick(){
//  element.textContent = " I am the best";

// // }

// element.addEventListener('dblclick', ()=>{
//  element.textContent = "strike is coming";

// })

// element.addEventListener('click', ()=>{
//     element.style.backgroundColor = "brown";

// })


// const child1 = document.getElementById("child1");
// child1.addEventListener('click', ()=>{
//     child1.textContent = "I am clicked";
// })


// const parent = document.getElementById("parent");
// console.log(parent.children);

// for (let child of parent.children) {
//     console.log(child);
//     child.addEventListener('click', ()=>{
//         child.textContent = "I am clicked";
//     })
    
// }

const grandparent = document.getElementById("grandparent");
grandparent.addEventListener('click', ()=>{
console.log("Grandparent is clicked")
}, true)

const parent = document.getElementById("parent");
parent.addEventListener('click', ()=>{
console.log("parent is clicked")
}, true)

const child = document.getElementById("child");
child.addEventListener('click', ()=>{
console.log("child is clicked")
}, true)


