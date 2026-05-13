const form =document.querySelector('.form1') ;
const email_u=document.querySelector('#email_u') ;
const country_i=document.querySelector('#country_i');
const postal_i=document.querySelector('#postal_i') ;
const password_i=document.querySelector('#password_i');
const password_c=document.querySelector('#password_c');
const submit_b =document.querySelector('.submit_b');


form.addEventListener('input',(e)=>{
    let node =null;
    switch(e.target){
        case email_u:
        node =email_u ;

        break;
        case country_i:
        node =country_i ;

        break ;
        case postal_i:
        node =postal_i ;

        break; 
        case password_i:
        node =password_i

        break;
        case password_c:
        node =password_c

        break;
    }
    if (node !=null){ 
    node.validity.typeMismatch ? node.setCustomValidity('Please Make sure its the right type') : node.setCustomValidity('');
    }
   
});

submit_b.addEventListener('click',(e)=>{
     let flag =0 ;
    form.childNodes.forEach(child=>{
        if (child.tagName =='INPUT'){
            if (child.validity.valueMissing ==true){
                flag++;
            }
        }
            
       

    }) ;
    if (flag > 0){
        e.preventDefault();
        alert("please make sure to enter values in each section!") ;
    } else (alert('High five!, Bazinga')) 
}) 