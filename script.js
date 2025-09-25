var logForm = document .querySelector('#logForm')
var errorMsg = document .querySelector('#errorMsg')

errorMsg.style.display ='none'

logForm .addEventListener('submit',(event)=>{
    event .preventDefault()
    const formData = new FormData(logForm)
    let username = formData .get('username')
    let passward = formData .get('password')
    if(username==='snehal@1105'&& passward==='Snehal@2004') {
          errorMsg.style.display ='block'
          errorMsg.innerHTML='Login Successfull !!'
          errorMsg.setAttribute('class','')
          errorMsg.classList.add('success')
    }else{
        errorMsg .style.display ='block'
        errorMsg .innerHTML='Login failed'
        errorMsg .setAttribute('class','')
        errorMsg .classList.add('error')
    } 
})