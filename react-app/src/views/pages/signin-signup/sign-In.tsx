import React from "react";
import "./sign-in.css";
import { useNavigate } from "react-router-dom";
import { Helmet } from 'react-helmet';


export const SignIn: React.FC = () => {
  const navigate = useNavigate();
  return (
    <>
    
    <Helmet>
    <title>Sign In</title>
    <meta name="description" content="This is the sign in page of our react app" />
  </Helmet>
    <div className="screen-wrapper">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            margin: "10px 0px 10px 0px",
          }}
        >
          <img style={{ height: "5vh", width: "5vw" }} src="/logo.svg" />
          <span
            style={{
              color: "black",
              alignSelf: "center",
              fontWeight: "bold",
              fontFamily: "Amazon Ember Arial, sans-serif",
            }}
          >
            Amazon.in
          </span>
        </div>
        <div className="login-card" style={{ padding: "30px" }}>
          <div>
            <div
              style={{
                color: "black",
                fontSize: "20px",
                fontFamily: "Amazon Ember Arial, sans-serif",
              }}
            >
              Sign in or create account
            </div>
          </div>
          <div>
            <div
              style={{
                color: "black",
                fontSize: "15px",
                fontWeight: "bold",
                fontFamily: "Amazon Ember Arial, sans-serif",
                marginTop: "15px",
              }}
            >
              Enter mobile number or email
            </div>
            <input
              type="text"
              style={{
                color: "white",
                background: "white",
                border: "solid 1px  rgba(128, 128, 128, 0.23)",
                borderRadius: "5px",
                height: "30px",
                width: "100%",
                marginTop: "5px",
              }}
            />
          </div>
          <div style={{ marginTop: "15px" }}>
            <button
              style={{
                background: "#ffd814",
                borderRadius: "40px",
                width: "100%",
                height: "40px",
                color: "black",
                fontWeight: "inherit",
                fontFamily: "inherit",
              }}
              onClick={() => {
                navigate("/signup");
              }}
            >
              Continue
            </button>
          </div>
          <div
            style={{
              color: "black",
              fontSize: "13px",
              marginTop: "10px",
              fontWeight: "450",
              marginBottom: "15px",
            }}
          >
            <span style={{ color: "black" }}>
              By continuing, you agree to Amazon's{" "}
            </span>
            <span style={{ color: "#2162a1", textDecorationLine: "underline" }}>
              Conditions of use 
            </span>
            <span style={{ color: "black" }}> and </span>
            <span style={{ color: "#2162a1", textDecorationLine: "underline" }}>
              Privacy Notice.
            </span>
          </div>
          <div style={{height:'1px', width:'100%', background:' rgba(128, 128, 128, 0.45)'}}></div>
          <div style={{color:'black', fontWeight: "bold",
                fontFamily: "Amazon Ember Arial, sans-serif", fontSize:'15px', margin:'13px 0px 2px 0px'}}>Buying for work?</div>
          <div style={{color:'#2162a1', fontSize:'15px', fontWeight:'450'}}>Shop on Amazon Business</div>
        </div>
      </div>
      <div style={{height:'2px', width:'100%', background:' rgba(128, 128, 128, 0.38)', marginTop:'45px'}}></div>
      <div>
        <div style={{display:'flex', color:'black', fontSize:'13px', fontWeight:'450', marginTop:'15px', marginBottom:'15px', justifyContent:'center'}}>
          <div>Conditions of Use</div>
          <div>Privacy Notice</div>
          <div>Help</div>
        </div>
      </div>
    </div>
    </>
  );
};
