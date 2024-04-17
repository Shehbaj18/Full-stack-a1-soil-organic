import React, { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { useHistory, Link } from "react-router-dom"; // Import Link from react-router-dom
import loginImage from "../images/login.jpg"; // Import the image

function Login() {
  const [emaillog, setEmaillog] = useState("");
  const [passwordlog, setPasswordlog] = useState("");
  const [flag, setFlag] = useState(false);
  const history = useHistory();

  function handleLogin(e) {
    e.preventDefault();

    // Retrieve user data from local storage
    const storedUserData = localStorage.getItem("userData");

    if (storedUserData) {
      const userData = JSON.parse(storedUserData);
      // Check if email and password match
      if (emaillog === userData.email && passwordlog === userData.password) {
        // Redirect to the profile page upon successful login
        history.push("/profile");
      } else {
        // Show alert if email or password is incorrect
        setFlag(true);
      }
    } else {
      // Show alert if no user data found
      setFlag(true);
    }
  }

  return (
    <div>
      {/* Set background image for the login page */}
      <style>
        {`
          body {
            background-image: url(${loginImage});
            background-size: cover;
            background-position: center;
            padding: 20px;
            margin: 0;
            font-family: sans-serif;
          }
        `}
      </style>
      <div className="container dark-container">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card mt-5">
              <div className="card-body">
                <h3 className="card-title text-center mb-4 text-white">Log In</h3>
                <Form onSubmit={handleLogin}>
                  <div className="form-group">
                    <label className="text-white">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter email"
                      value={emaillog}
                      onChange={(event) => setEmaillog(event.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="text-white">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Enter password"
                      value={passwordlog}
                      onChange={(event) => setPasswordlog(event.target.value)}
                    />
                  </div>

                  <div className="form-group mt-3">
                    <Button variant="dark" type="submit" className="btn-lg btn-block">
                      Login
                    </Button>
                  </div>

                  {flag && (
                    <Alert variant="danger" className="mt-3">
                      Incorrect email or password. Please try again.
                    </Alert>
                  )}
                </Form>
              </div>
              {/* Add the link to the registration page */}
              <div className="card-footer text-center">
                <p className="text-white mb-0">Not a member? <Link to="/register">Join now</Link></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
