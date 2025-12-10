function fun_greet(){
    const name=document.getElementById("name").value;

    if(name==""){
        alert("you must enter name to greet you.")
    }
    else{
        document.getElementsByTagName("h1")[0].innerText="Hello,"+name;
        document.querySelector("input").value = "";
    }
    
}
function check_enter(event){
    if(event.key==="Enter"){
        fun_greet();

    }
}

function change_color(box){
    const color = box.innerText;
    box.style.backgroundColor = color;
}