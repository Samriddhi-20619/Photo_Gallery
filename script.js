function handleInput(){
    const error= document.getElementsByClassName("error")[0];
    const input = document.getElementById("num").value;
    const count = Number(input)
    if (count<1 || count>10){
        error.textContent = "Number should be between 0 and 11";
        return;
    }
    else{
        error.textContent="";
    }
    const gallery = document.getElementsByClassName("gallery")[0];
    gallery.innerHTML ="";
    for (let i=1 ; i<=count; i++){
        const img = document.createElement("img")
        const random = Math.floor(Math.random()*1000);
        img.src = "https://picsum.photos/300?random=" + random;
        gallery.appendChild(img)
    }
}