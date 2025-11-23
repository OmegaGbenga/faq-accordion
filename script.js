let faqContainer=document.querySelectorAll(".faq");
let questionContainer=document.querySelectorAll(".question");
let iconSwitch=document.querySelectorAll(".material-symbols-outlined");
let answerContainer=document.querySelector(".answer");

iconSwitch.forEach(icon=>{
    icon.addEventListener("click", ()=>{
        icon.classList.toggle("active")

        let faq=icon.closest(".faq")
        answer=faq.querySelector(".answer")

        answer.classList.toggle("active")
    })
})