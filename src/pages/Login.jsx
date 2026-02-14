// Login page

import { useState } from "react";
import loginimg from "../assets/images/loginimg.webp";

function Login() {

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const validateForm = () => {
        let newErrors = {};

        if (!formData.email) {
            newErrors.email = "Email is required";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validateForm()) {
            alert("Login Successful ✅");
        }
    };

    return (
        <div
            className="vh-100 d-flex justify-content-center align-items-center"
            style={{
                backgroundImage: `
        linear-gradient(rgba(56, 55, 55, 0.6), rgba(0,0,0,0.6)),
        url(${loginimg})
    `,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat"
            }}

        >
            <div className="bg-dark bg-opacity-75 p-5 rounded text-white"
                style={{ width: "350px", backdropFilter: "blur(10px)" }}>

                <h3 className="text-center mb-4">Login</h3>

                {/* Email */}
                <div className="input-group mb-2">
                    <span className="input-group-text">
                        <i className="bi bi-envelope-fill"></i>
                    </span>
                    <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Email"
                        onChange={handleChange}
                    />
                </div>
                {errors.email && <small className="text-danger">{errors.email}</small>}

                {/* Password */}
                <div className="input-group mb-2 mt-2">
                    <span className="input-group-text">
                        <i className="bi bi-lock-fill"></i>
                    </span>
                    <input
                        type="password"
                        name="password"
                        className="form-control"
                        placeholder="Password"
                        onChange={handleChange}
                    />
                </div>
                {errors.password && <small className="text-danger">{errors.password}</small>}

                <button
                    className="btn btn-primary w-100 mt-3"
                    onClick={handleSubmit}
                >
                    Login
                </button>
            </div>
        </div>
    );
}

export default Login;
