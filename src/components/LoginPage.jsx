import React, { useState } from 'react'

function LoginPage(props) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin(e){
        e.preventDefault();
        console.log("Email: " + email);
        console.log("Password: " + password);
    }

  return (
    <div>
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
            <div>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <br/>
            <div>
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            <br/>
            <button type="submit">Login</button>
        </form>

        <br/>
        <button onClick={props.onBack}>Back to home</button>
    </div>
  )
}

export default LoginPage