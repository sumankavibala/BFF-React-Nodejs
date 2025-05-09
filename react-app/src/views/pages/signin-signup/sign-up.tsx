import React from 'react';
import {useNavigate} from 'react-router-dom';
import { Helmet } from 'react-helmet';

const SignUp = () => {
  const navigate = useNavigate();
  return (
    <>
    <Helmet>
      <title>Sign Up</title>
      <meta name="description" content="This page explains signup about our react app" />
    </Helmet>
    <div style={{alignSelf:'center', justifySelf:'center', fontSize:100}}>sign-up</div>
    <button onClick={() => {navigate("/home");}}>Home</button>
    </>
  )
}

export default SignUp;