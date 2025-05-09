import React from 'react';
import { Helmet } from 'react-helmet';

const Home = () => {
  return (
    <>
        <Helmet>
      <title>Home1</title>
      <meta name="description" content="This is the homepage of our react app" />
    </Helmet>
    <div style={{alignSelf:'center', justifySelf:'center', display:'flex', fontSize:100}}>Home</div>
    </>
  )
}

export default Home