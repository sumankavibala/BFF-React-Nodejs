import React from "react";
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import { SignIn }  from "./views/pages/signin-signup/sign-In";
import SignUp from "./views/pages/signin-signup/sign-up";
import Home from "./views/pages/signin-signup/home"

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
    <Route path="/" element={<SignIn/>} />   
    <Route path="/signup" element={<SignUp/>}/> 
    <Route path="/home" element={<Home/>}/>
    </>
  )
)