const reasons = [
"You make bad days feel lighter",
"I smile like an idiot when you text",
"You understand me without me explaining",
"You make silence comfortable",
"You became my peace",
"I love telling you random things",
"You are my safe place",
"You make ordinary days special",
"Your voice fixes my mood",
"I just feel lucky you exist"
];

let used = [];

function newReason() {

    if(used.length === reasons.length){
        document.getElementById("reason").innerText =
        "And still not enough to explain how much I love you ❤️";
        return;
    }

    let random;
    do{
        random = Math.floor(Math.random() * reasons.length);
    }while(used.includes(random));

    used.push(random);

    const text = document.getElementById("reason");
    text.style.opacity = 0;

    setTimeout(()=>{
        text.innerText = reasons[random];
        text.style.opacity = 1;
    },300);
}