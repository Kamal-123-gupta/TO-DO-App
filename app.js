// let todo=[];
// let req=prompt("please enter your choice:");
// while(true){
//     if(req=="quit"){
//         console.log("quit");
//         break;
//     }
//     if(req=="list"){
       
//             console.log("------------------");
//             for(task of todo){
//                 console.log(task);
//             }
//             console.log("--------------");
//         }  
//         else if(req=="add"){
//             console.log('this is not a sur');
//         }  
// }
// for adding task in list if we write in text box
let text=document.querySelector("input");
// text.addEventListener("submit",function(){
let ul=document.querySelector("ul");
// })
let btn=document.querySelector("button");
btn.addEventListener("click",function(){
    let item=document.createElement("li");/*creating new list element*/
    item.innerText=text.value;/*set value to new item*/


    // for adding delete button to all item in list
    let delbtn=document.createElement("button");
    delbtn.innerText="delete";
    delbtn.classList.add("delete")/*give class to button*/
    item.appendChild(delbtn);/*add delete button to item;*/

    ul.appendChild(item);/*appending item to ul*/
    console.log(text.value);
    text.value=""/*reset the value*/
});
ul.addEventListener("click", function(event){
  if (event.target && event.target.classList.contains("delete")) {
    const li = event.target.parentElement;
    li.classList.add("removing");
    setTimeout(() => li.remove(), 260); // matches CSS keyframe length
  }
});
ul.addEventListener("click",function(event){
    if(event.target.nodeName="BUTTON"){
        let lisitem=event.target.parentElement;
        lisitem.remove();
        // console.log(lisitem)
        console.log("delete");
    }else{
        console.log("not deleted");
    }
//     if(console.log(event.target.No))
//     console.log(event.target);/*determine click on which key*/
//     console.log("button clicked");
})
// let del=document.querySelector(".delete");
// for(d of del){
//         d.addEventListener("click",function(){
        
//         let parent=this.parentElement();
//         console.log(parent);
//         parent.value="";
//         parent.remove();
//     });
// }

