import React, { useState } from 'react';
import Login from './Login';
import Register from './SignUp';

const Authenticate = () => {

  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="AuthenticatePage">

      {isLogin ?
      
      <Login  setIsLogin = {setIsLogin} />
    
      :
      
      <Register setIsLogin = {setIsLogin} />
      }

    </div>
  )
}

export default Authenticate;