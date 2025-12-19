
const dropdowns=document.querySelectorAll(".dropdwon select");
let btn=document.querySelector("#btn");//silly not ALL
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");


for(let select of dropdowns){//from and to
    for(currCode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);//target matlab selected option
        

    })
}

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};


btn.addEventListener("click", async (evt) => {
  evt.preventDefault();

 
    let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal <0 ) {
    amtVal = 1;
    amount.value = "1";

  }

  let url=`https://latest.currency-api.pages.dev/v1/currencies/${fromCurr.value.toLowerCase()}.json`;
    let response=await fetch(url);
    const data=await response.json();//silly in no await
      let c1=fromCurr.value.toLowerCase();
      let c2=toCurr.value.toLowerCase();

    //   console.log(data.c1.c2);//this is wrong notation
    console.log(data[c1][c2]);
    msg.innerText=` ${amount.value} ${fromCurr.value}=${amount.value*data[c1][c2]} ${toCurr.value}`;
    console.log(amount.value);
    

      
    //   console.log(data.c1.c2);
});







