var getstarted=document.getElementById("start");
var loginblock=document.getElementById("login");
getstarted.addEventListener("click", function(){
    loginblock.style.display="block";
});

var home=document.getElementById("loginbutton");
home.addEventListener("click",function(){
    window.location.href="careerhome.html";
});







/*button{
                width: 150px;
                height: 45px;
                border-radius: 4px;
                background-color: rgb(86, 118, 113);
                color: aliceblue;
            }
            button:hover{
                background-color: rgb(6, 121, 83);
                color: black;
                box-shadow: 1px;
                border-radius: 10px;
                border-color: rgba(0, 0, 0, 0.805);*/
