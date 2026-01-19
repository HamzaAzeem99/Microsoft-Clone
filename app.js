let name = prompt("Enter Your Name (First Letter Capital)")
let logo = (document.getElementById("userLogo"))



if(name === null || name.trim() === ""){
userLogo.innerText = "Microsoft";
}else{
    userLogo.innerText = name + "soft";
}