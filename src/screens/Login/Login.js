import React from "react";
import "./Login.css";
import Form from "react-bootstrap/Form";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="vyzmo-main-wrapper">
      <div className="vyzmo-add-Login">
        <h3>Welcome</h3>
        <p>Sign in to continue</p>
        <div className="Login-wrapper">
          <Form>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter email" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" />
            </Form.Group>
            <button className="btn vyzmo-btn" type="submit">
              Submit
            </button>
          </Form>
          <div className="new-user-sign-in">
              <small>New User? <a href="https://www.frontendtest.website/register">Sign up</a> </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
