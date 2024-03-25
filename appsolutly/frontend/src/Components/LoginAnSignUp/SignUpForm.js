import {useState} from "react";
import {useRegistration} from "./useSignUp";
import Error from "./Error";
import Success from "./Success";

export default function RegisterForm({toggleForm}) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {registration, error, isLoading, success} = useRegistration();

    const handleSubmit = async (event) => {
        event.preventDefault();
        await registration(name, email, password);
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Name</span>
                    </label>
                    <input
                        type="text"
                        onChange={(e) => setName(e.target.value)}
                        value={name}
                        placeholder="Name"
                        className="input border border-gray-300 rounded p-2 mb-2"
                        style={{marginLeft:" 65px"}}
                    />
                </div>
                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Email</span>
                    </label>
                    <input
                        type="text"
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        placeholder="Email"
                        className="input border border-gray-300 rounded p-2 mb-2"
                        style={{marginLeft:" 67px"}}
                    />
                </div>
                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Password</span>
                    </label>
                    <input
                        type="password"
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                        placeholder="Password"
                        className="input border border-gray-300 rounded p-2 mb-2"
                        style={{marginLeft:" 39px"}}
                    />
                </div>
                <div className="form-control mt-6" style={{marginTop:"30px", backgroundColor: "#006262",
                    color: '#ffffff', padding: "5px",
                    border: "none", transition: "background-color 0.3s ease",borderRadius:" 5px"}}>
                    <button className="btn btn-neutral rounded-none" disabled={isLoading}>
                        {isLoading ? (
                            <span className="loading loading-spinner loading-sm"></span>
                        ) : (
                            "Registrieren"
                        )}
                    </button>
                </div>
                <p className="mt-4 text-center">
                    Doch schon einen Account?{" "}
                    <button className="link link-hover" onClick={toggleForm} style={{marginLeft: '40px',marginTop:"40px", backgroundColor: "#006262",
                        color: '#ffffff', padding: "5px",
                        border: "none", transition: "background-color 0.3s ease"}}>
                        Login
                    </button>
                </p>
            </form>
            {error && <Error message={error}/>}
            {success && <Success message={success}/>}
        </div>
    );
}
