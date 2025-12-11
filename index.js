

//chack balance

const balance = document.querySelector("#Balance");
const chack = document.querySelector("#chack") 


chack.addEventListener("click",()=>{
    balance.classList.toggle("hidden");

setTimeout(()=>{
    balance.classList.add("hidden")
},3000)

})

//add money

const addMoney = document.querySelector("#addMoney");
const addDiv = document.querySelector("#addDiv");
const add = document.querySelector("#add")

const input= document.querySelector("#input")
let rendomBalance = 0





//add money 

addMoney.addEventListener("click",()=>{
    addDiv.classList.remove("hidden");
    

    setTimeout(()=>{
        addDiv.classList.add("hidden");
    },30000)
});







add.addEventListener("click",()=>{
let amount = Number(input.value);

if(amount > 0){
    rendomBalance+= amount;

    balance.textContent = "Your Balance: "+rendomBalance +" ৳";

    input.value = "";
    addDiv.classList.add("hidden")
}else{
    alert("Mama Takar Amount Daw ")
}
})



const Withdraw =document.querySelector("#Withdraw");
const out = document.querySelector("#out");
const addDiv2 = document.querySelector("#addDiv2")
const inputout = document.querySelector("#inputout");


// cash out 

Withdraw.addEventListener("click",()=>{
    addDiv2.classList.remove("hidden")

    setTimeout(()=>{
        addDiv2.classList.add("hidden")
    },30000)
})

out.addEventListener("click",()=>{
    let amount = Number(inputout.value);

    if(amount > 0){
        rendomBalance -= amount

        balance.textContent = "Your Balance: "+rendomBalance +" ৳"

        inputout.value = ""
        addDiv2.classList.add("hidden");
    }else{
        alert("Sorry Mama Tomar Accounte Taka Nai !!")
    }
})


// deposit money 

const dipoBtn = document.querySelector("#dipoBtn");
const inputdipo = document.querySelector("#inputdipo");
const addDiv3 = document.querySelector("#addDiv3");
const DpMoney = document.querySelector("#DpMoney");



DpMoney.addEventListener("click",()=>{
    addDiv3.classList.remove("hidden");

    setTimeout(()=>{
        addDiv3.classList.add("hidden")
    },30000)
})


dipoBtn.addEventListener("click",()=>{
    let amount = Number(inputdipo.value)

    if(amount > 0 ){
        rendomBalance-= amount ;

        balance.textContent = "Your Balance: "+rendomBalance +" ৳"

        inputdipo.value = ""

        addDiv3.classList.add("hidden")
    }else{
        alert("Mama Tomar Deposit Hoy Nei !!")
    }
})