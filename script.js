const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirm_password = document.getElementById("confirm-password");
const button  =document.getElementById("submit");

form.addEventListener("submit",function(e){
  e.preventDefault();
  // check Required
  const isRequired = checkRequired([username,email,password,confirm_password]);

  let isFormValid  =isRequired;

  if(isRequired){
    const isUsernameValid = checkLength(username, 3, 15);
    const isEmailValid = checkEmail(email);
    const isPasswordValid = checkLength(password, 6, 25);
    const isPasswordsMatch = checkPasswordsMatch(password, confirm_password);
    isFormValid = isUsernameValid && isEmailValid && isPasswordValid && isPasswordsMatch;
  }
  if(isFormValid){
    alert("Register Successfully");
    form.reset();
    document.querySelectoAll(".inputClass").forEach(div =>{
      div.className ="inputClass";
      

    })
    
  }
  

 



});

function checkRequired(inputArray){
  let isValid = true;
  inputArray.forEach(input =>{
    // password is required
    if(input.value.trim() === ""){
      showError(input,`${getFieldName(input)} is Required`);
      isValid =false;
    }
    else{
      showSuccess(input);
      
    }

    return isValid;

  

  });
  
}
function checkPasswordsMatch(input1,input2){
  if(input1.value !== input2.value){
    showError(input2,"Password doesn't Match");
    return false;
  }
  return true;

}

function checkEmail(input){
   // Email regex that covers most common email formats
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(emailRegex.test(input.value.trim())){
    showSuccess(input);
    return true;
  }
  else{
    showError(input,"Email is not Valid");
    return false;
  }

}
function checkLength(input, min, max){
  if(input.value.length < min){
    showError(input,`${getFieldName(input)} must be at least ${min} characters.`);
    return false;
  }
  else if(input.value.length > max){
    showError(input,`${getFieldName(input)} must be less than ${max} characters.`);
    return false;

  }
  else{
    showSuccess(input);
    return true;
  }
}

function showError(input,message){
  const inputClass = input.parentElement;
  inputClass.classList.add("error");
  const small =inputClass.querySelector("small");
  small.innerText =message;
}
function showSuccess(input){
  const inputClass =input.parentElement;
  inputClass.classList.add("success");
  const small =inputClass.querySelector("small");
  small.innerText ="";



}
function getFieldName(input){
  return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}
