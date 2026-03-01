let apparatsData = [
    {name:"Coffe",price:150},
    {name:"Cacao",price:300},
    {name:"Nescaffe",price:450},
    {name:"Chockolate",price:600},
    {name:"Cappuccino",price:750},
]

const section = document.querySelector("section")
const input = document.querySelector("input")



apparatsData.forEach((data,index)=>{

  const selected = document.createElement("div");
  selected.classList.add("selected")
  const span = document.createElement("span")
  const button = document.createElement("button");
const modalBox = document.querySelector(".modalBox")
  span.innerText += data.name
  button.innerText +=data.price
button.addEventListener("click",()=>{

        if (Number(input.value) < Number (button.innerText)) {
            modalBox.classList.add("active")
            modalBox.innerHTML = "<h1>Հմմ բավարար գումար չունեք</h1>"
            return setTimeout(()=>{
                modalBox.classList.remove("active")
            },6000)
        }else{

              const result = Number(input.value) - data.price
           modalBox.classList.add("active")
            modalBox.innerHTML = `
            <h1>Ձեր ${data.name}-ն պատրաստ է</h1>
            <h1>ձեր Վճարած Գումարը։ ${input.value}</h1>
            <h1>${data.name}-ի Գումարը։ ${data.price}</h1>
            <h1>Մանրը։ ${result}</h1>
            
            `
        input.value = result;

        return setTimeout(()=>{
         modalBox.classList.remove("active")
        },6000)
        }


  

})



  selected.append(span,button)
section.append(selected)
  
})