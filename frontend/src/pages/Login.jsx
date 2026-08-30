import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);

    // =========================
    // NORMAL LOGIN
    // =========================

    const handleLogin = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            setMessage(error.message);
            setLoading(false);
            return;
        }

        setLoading(false);

        navigate("/dashboard");
    };


    // =========================
    // GOOGLE LOGIN
    // =========================

    const handleGoogleLogin = async () => {
        setGoogleLoading(true);
        setMessage("");

        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: window.location.origin + "/dashboard"
            }
        });

        if (error) {
            setMessage(error.message);
            setGoogleLoading(false);
        }
    };


    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1>House Price AI</h1>

                <h2>Login</h2>


                {/* =========================
                    EMAIL/PASSWORD LOGIN
                ========================= */}

                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading || googleLoading}
                    >
                        {loading
                            ? "Logging in..."
                            : "Login"}
                    </button>

                </form>


                {/* =========================
                    OR
                ========================= */}

                <div className="or-divider">
                    <span>OR</span>
                </div>


                {/* =========================
                    GOOGLE LOGIN
                ========================= */}

                <button
                    type="button"
                    className="google-button"
                    onClick={handleGoogleLogin}
                    disabled={loading || googleLoading}
                >

                    <svg
                        className="google-icon"
                        viewBox="0 0 24 24"
                    >
                        <path
                            fill="#4285F4"
                            d="M21.35 12.27c0-.79-.07-1.55-.22-2.27H12v4.3h5.23a4.47 4.47 0 0 1-1.94 2.93v2.43h3.14c1.84-1.69 2.92-4.18 2.92-7.39z"
                        />

                        <path
                            fill="#34A853"
                            d="M12 21.75c2.63 0 4.84-.87 6.45-2.36l-3.14-2.43c-.87.58-1.98.93-3.31.93-2.55 0-4.71-1.72-5.49-4.03H3.27v2.51A9.75 9.75 0 0 0 12 21.75z"
                        />

                        <path
                            fill="#FBBC05"
                            d="M6.51 13.86A5.86 5.86 0 0 1 6.2 12c0-.65.11-1.28.31-1.86V7.63H3.27A9.75 9.75 0 0 0 2.25 12c0 1.57.38 3.05 1.02 4.37l3.24-2.51z"
                        />

                        <path
                            fill="#EA4335"
                            d="M12 6.11c1.43 0 2.71.49 3.72 1.45l2.79-2.79C16.83 3.18 14.63 2.25 12 2.25a9.75 9.75 0 0 0-8.73 5.38l3.24 2.51C7.29 7.83 9.45 6.11 12 6.11z"
                        />
                    </svg>

                    {googleLoading
                        ? "Connecting to Google..."
                        : "Continue with Google"}

                </button>


                {/* =========================
                    MESSAGE
                ========================= */}

                {message && (
                    <p className="error">
                        {message}
                    </p>
                )}


                {/* =========================
                    REGISTER LINK
                ========================= */}

                <p>
                    Don't have an account?{" "}

                    <Link to="/register">
                        Register
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;