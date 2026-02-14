// Signup page

import { useState } from "react";
import signupimg from "../assets/images/signupimg.avif";

function Signup() {

    const [formData, setFormData] = useState({
        name: "",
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

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Invalid email format";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validateForm()) {
            alert("Registration Successful ✅");
        }
    };

    return (
        <div
            className="vh-100 d-flex justify-content-center align-items-center"
            style={{
                backgroundImage: `
                        linear-gradient(rgba(56, 55, 55, 0.6), rgba(0,0,0,0.6)),
                        url(${signupimg})
                    `,
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
        >
            <div className="bg-dark bg-opacity-75 p-4 rounded text-white"
                 style={{ width: "350px", backdropFilter: "blur(10px)" }}>

                <h3 className="text-center mb-4">Signup</h3>

                {/* Name */}
                <div className="input-group mb-2">
                    <span className="input-group-text">
                        <i className="bi bi-person-fill"></i>
                    </span>
                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Name"
                        onChange={handleChange}
                    />
                </div>
                {errors.name && <small className="text-danger">{errors.name}</small>}

                {/* Email */}
                <div className="input-group mb-2 mt-2">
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
                    className="btn btn-success w-100 mt-3"
                    onClick={handleSubmit}
                >
                    Register
                </button>
            </div>
        </div>
    );
}

export default Signup;
