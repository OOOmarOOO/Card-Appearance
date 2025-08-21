document.body.style.height = "100vh";
document.body.style.margin = "0";
document.body.style.background = "linear-gradient(270deg, red, orange, yellow, green, blue, indigo, violet)";
document.body.style.backgroundSize = "400% 400%";
document.body.style.animation = "gradientMove 10s ease infinite";
let style = document.createElement("style");
style.textContent = `
@keyframes gradientMove {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}
`;
document.head.appendChild(style);

let Container=document.createElement("div")
Container.style.textAlign = "center";
Container.style.fontFamily = "'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif";

// مكان الكروت
let CardsContainer = document.createElement("div");
CardsContainer.style.marginTop = "20px";

function Card() {
    let Card = document.createElement("div")
    let Title = document.createElement("h1")
    let Image = document.createElement("img")
    let Age = document.createElement("h2")

    Card.style.width="220px"
    Image.style.width="100%"
    Card.style.padding="10px"
    Card.style.display="inline-block"
    Card.style.marginLeft="30px"
    Card.style.background="black"
    Card.style.marginBottom="20px"
    Card.style.color="silver"
    Card.style.marginTop="20px"

    let Title_2 = document.createTextNode("Omar Mahmoud")
    let Age_2 = document.createTextNode("11")
    
    Image.src="Js.png"
    Image.style.borderRadius="10px"
            
    Title.appendChild(Title_2)
    Age.appendChild(Age_2)           
    Card.appendChild(Title)
    Card.appendChild(Age)
    Card.appendChild(Image)

    // نخلي الكارد يظهر في CardsContainer (تحت الأزرار)
    CardsContainer.appendChild(Card)
}

// زرار Gold
let Button=document.createElement("button")
let Text_Button=document.createTextNode("Gold")
Button.style.width="100px"
Button.style.height="50px"
Button.style.marginTop="20px"
Button.style.borderRadius="10px"
Button.style.fontSize="20px"
Button.style.borderColor="black"
Button.style.borderBlockWidth="3px"
Button.style.backgroundColor="gold"

// زرار Silver
let Button_1=document.createElement("button")
let Text_Button_1=document.createTextNode("Silver")
Button_1.style.width="100px"
Button_1.style.height="50px"
Button_1.style.marginTop="20px"
Button_1.style.marginLeft="10px"
Button_1.style.borderRadius="10px"
Button_1.style.fontSize="20px"
Button_1.style.borderColor="black"
Button_1.style.borderBlockWidth="3px"
Button_1.style.backgroundColor="Silver"

// زرار Card
let Button_2=document.createElement("button")
let Text_Button_2=document.createTextNode("Card")
Button_2.style.width="100px"
Button_2.style.height="50px"
Button_2.style.marginTop="20px"
Button_2.style.marginRight="10px"
Button_2.style.borderRadius="10px"
Button_2.style.fontSize="20px"
Button_2.style.borderColor="black"
Button_2.style.borderBlockWidth="3px"
Button_2.style.backgroundColor="#00fff2"

// أحداث الأزرار
Button.addEventListener("click",function(){
    Button.style.backgroundColor="silver"
    Button.innerHTML="Silver";
})

Button_1.addEventListener("click",function(){
    Button_1.style.backgroundColor="#a04141"
    Button_1.innerHTML="Bronze";
})

Button_2.onclick=Card

// نضيف النصوص للأزرار
Button_1.appendChild(Text_Button_1)
Button_2.appendChild(Text_Button_2)
Button.appendChild(Text_Button)

// نضيف الأزرار للكونتينر
Container.appendChild(Button_2)
Container.appendChild(Button)
Container.appendChild(Button_1)

// نضيف الكروت تحت الأزرار
Container.appendChild(CardsContainer)

document.body.appendChild(Container)
