export default function Form({email,password,setEmail,setPassword,setEmailError,setPasswordError,emailError,passwordError}){

    const emailInput = (event)=>{
        setEmail(event.target.value)
    }

     const passwordInput = (event)=>{
        setPassword(event.target.value)
    }
const submit = () => {

    let valid=true;


  if (!email) {
    setEmailError("Please fill the field");
    valid=false;
  }else{
    setEmailError("")
  };

  if (!password) {
    setPasswordError("Please fill the field");
    valid=false;
  }else{
    setPasswordError("")
  };
  if(valid){
    alert("login successfully")
  }

  
};





    return(
        <div className="flex flex-col justify-center items-center w-100 mx-auto mt-4 h-88 shadow-[0_2px_10px_rgba(0,0,0,0.5)] rounded-lg p-4" >

            <h1 className="text-blue-700 text-2xl  font-bold">Facebook Login</h1>

            <input type="text" placeholder="Enter your Email or Phone number" onChange={emailInput} value={email}className=" w-80 border p-2 rounded-md mt-5 ml-5" />
           {emailError && <p className="text-red-500 ml-5">{emailError}</p>}
            <input type="password" placeholder="Enter your Password" onChange={passwordInput} value={password} className=" w-80 border p-2 rounded-md mt-5 ml-5"/>
           {passwordError&& <p className="text-red-500 ml-5">{passwordError}</p>}
            <button className="  w-80 border p-1 rounded-md mt-5 ml-5 bg-blue-600 text-white active:scale-95" onClick={submit}>Log In</button>
            <div className="flex"> 
                <p className="p-1 mt-5 ml-5"><a href="">Forgot password?</a></p>
                <button className="w-40 p-1 rounded-md mt-5  bg-green-500 text-white active:scale-95">Create New Account</button>
            </div>

        </div>
    )
}