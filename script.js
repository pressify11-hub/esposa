let step=0;


function nextScene(){

let text=document.getElementById("text");


step++;


if(step==1){

text.innerHTML=
"🌇 Sunset arrives...<br><br>"+
"King Meet has been kidnapped.<br>"+
"Princess Dhara starts running for help.";

}


else if(step==2){

text.innerHTML=
"🏡 Dhara reaches Knight Moin's house.<br><br>"+
"She meets Moin and his dog Sheru 🐶.<br>"+
"Doodle 🐶 arrives and they become friends.";

}


else if(step==3){

text.innerHTML=
"⚔️ Moin says:<br><br>"+
"Don't worry, I will help you save the kingdom.";

}


else if(step==4){

text.innerHTML=
"🌙 Night arrives...<br><br>"+
"Campfire, stars, Sheru and Doodle sleeping nearby.";

}


else if(step==5){

text.innerHTML=
"💬 Moin:<br>"+
"I still miss those days...<br>"+
"When you used to say Good Night Pudding.";

}


else{

text.innerHTML=
"❤️ Chapter 1 Complete";

}

}
