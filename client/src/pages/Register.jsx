import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post(
                "/auth/register",
                form
            );

            alert("Registered Successfully");

            navigate("/");
        } catch (error) {
            console.log(error);
            alert("Registration Failed");
        }
    };

    return (
        <div className="container">

            <div
                className="row justify-content-center align-items-center"
                style={{ minHeight: "100vh" }}
            >

                <div className="col-md-5">

                    <div className="card shadow-lg border-0">

                        <div className="card-body p-5">

                            <h2 className="text-center text-success mb-4">
                                Personal CRM
                            </h2>

                            <h4 className="text-center mb-4">
                                Register
                            </h4>

                            <form onSubmit={handleSubmit}>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter Name"
                                    className="form-control mb-3"
                                    onChange={handleChange}
                                    required
                                />

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter Email"
                                    className="form-control mb-3"
                                    onChange={handleChange}
                                    required
                                />

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter Password"
                                    className="form-control mb-3"
                                    onChange={handleChange}
                                    required
                                />

                                <button
                                    type="submit"
                                    className="btn btn-success w-100"
                                >
                                    Register
                                </button>

                            </form>

                            <p className="text-center mt-3">

                                Already have an account?

                                <Link
                                    to="/"
                                    className="ms-2"
                                >
                                    Login
                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Register;