//  ab direct addEventListener root mai lagado phir pata chal he jayga
//  ki hum kis mai click krrha aur kya target hoga by eventbubbling


const Root=document.getElementById('root');
Root.addEventListener('click',(event)=>{
    if(event.target.tagName=='BUTTON')//-> ye line isliya kyuki maina h1 tag mai kuch dala aur mai jab usma click krrha toh bhai background color change hojarha aur woh hama nhi krna ha isliya humna condition daldi ki woh tagname button hoga toh he color change krna
    document.body.style.backgroundColor=event.target.id;
    
})
