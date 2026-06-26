import React, { useState } from 'react'
import styled from "styled-components"
import TextInput from "./TextInput"
import Button from "./Button"
import { useDispatch } from 'react-redux';
import {UserSignUp} from "../api";

import {loginSuccess} from "../redux/reducer/userSlice";
const Container=styled.div`
display:flex;
flex-direction:column;
gap:36px;
`;
const Title=styled.div`
font-size:30px;
font-weight:800;
color:${({theme})=>theme.text_primary};
`;
const Span=styled.div`
font-size:16px;
font-weight:400;
color:${({theme})=>theme.text_secondry+90};
`;

const SignUp = () => {
  const [name,setName]=useState("");
  const dispatch=useDispatch();
const [loading,setLoading]=useState(false);
const [buttonDisabled,setButtonDisabled]=useState(false);
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const validateInputs = () => {
  if (!name || !email || !password) {
    alert("Please fill in all fields");
    return false;
  }
  return true;
};
const handelSignUp=async()=>{
  setLoading(true);
  setButtonDisabled(true);
 
  if(validateInputs()){
    await UserSignUp({name,email,password}).then((res)=>{
      dispatch(loginSuccess(res.data));
      console.log("Signup response:", res);
      alert("Account Created Successfully");
      setLoading(false);
      setButtonDisabled(false);
    }).catch((err)=>{
      alert(err.response?.data?.message || "Signup failed");
      setLoading(false);
      setButtonDisabled(false);
    })
  }else{
    setLoading(false);
    setButtonDisabled(false);
  }
}

  return <Container>
    <div>
        <Title>
           Create New Account 👏
        </Title>
        <Span>Please sign up with your details here</Span>
    </div>

    <div style={{
        display:"flex",
        gap:"20px",
        flexDirection:"column",

    }}>
      <TextInput label ="Full name" placeholder="Enter your Full name" value={name} handelChange={(e)=>setName(e.target.value)}/>
<TextInput label ="Email Address" placeholder="Enter your email address" value={email} handelChange={(e)=>setEmail(e.target.value)}/>
<TextInput label ="Password" password placeholder="Enter your password" value={password} handelChange={(e)=>setPassword(e.target.value)}/>
<Button text= "SignUp" onClick={handelSignUp} isLoading={loading} isDisabled={buttonDisabled}/>
    </div>
  </Container>
   
  
}

export default SignUp;