import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";

function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");

    const [otpSent, setOtpSent] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);


    // =========================
    // SEND OTP
    // =========================

    const handleRegister = async (e) => {

        e.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");

        if (password.length < 6) {
            setError(
                "Password must contain at least 6 characters."
            );

            setLoading(false);
            return;
        }


        const { error } = await supabase.auth.signInWithOtp({

            email: email,

            options: {
                shouldCreateUser: true,

                data: {
                    full_name: name
                }
            }

        });


        if (error) {

            setError(error.message);

            setLoading(false);

            return;
        }


        setOtpSent(true);

        setMessage(
            `OTP has been sent to ${email}. Please check your email.`
        );

        setLoading(false);
    };


    // =========================
    // VERIFY OTP
    // =========================

    const handleVerifyOTP = async (e) => {

        e.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");


        const { data, error } =
            await supabase.auth.verifyOtp({

                email: email,

                token: otp,

                type: "email"

            });


        if (error) {

            setError(
                error.message
            );

            setLoading(false);

            return;
        }


        // =========================
        // SET PASSWORD
        // =========================

        const { error: passwordError } =
            await supabase.auth.updateUser({

                password: password,

                data: {
                    full_name: name
                }

            });


        if (passwordError) {

            setError(
                passwordError.message
            );

            setLoading(false);

            return;
        }


        setMessage(
            "Email verified and registration successful!"
        );

        setLoading(false);


        setTimeout(() => {

            navigate("/dashboard");

        }, 1500);
    };


    // =========================
    // RESEND OTP
    // =========================

    const handleResendOTP = async () => {

        setResendLoading(true);
        setMessage("");
        setError("");


        const { error } =
            await supabase.auth.signInWithOtp({

                email: email,

                options: {
                    shouldCreateUser: true,

                    data: {
                        full_name: name
                    }
                }

            });


        if (error) {

            setError(error.message);

        } else {

            setMessage(
                `A new OTP has been sent to ${email}.`
            );

        }


        setResendLoading(false);
    };


    return (

        <div className="auth-container">

            <div className="auth-card">

                <h1>House Price AI</h1>

                <h2>
                    {otpSent
                        ? "Verify Email"
                        : "Create Account"}
                </h2>


                {!otpSent ? (

                    /* =========================
                       REGISTRATION FORM
                    ========================= */

                    <form onSubmit={handleRegister}>

                        <input
                            type="text"
                            placeholder="Full Name"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            required
                        />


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
                            minLength="6"
                            required
                        />


                        <button
                            type="submit"
                            disabled={loading}
                        >

                            {loading
                                ? "Sending OTP..."
                                : "Create Account"}

                        </button>

                    </form>

                ) : (

                    /* =========================
                       OTP FORM
                    ========================= */

                    <form onSubmit={handleVerifyOTP}>

                        <p className="otp-info">
                            We have sent a 6-digit verification
                            code to:
                        </p>


                        <p className="otp-email">
                            {email}
                        </p>


                        <input
                            type="text"
                            placeholder="Enter 6-digit OTP"
                            value={otp}
                            onChange={(e) => {

                                const value =
                                    e.target.value
                                        .replace(/\D/g, "")
                                        .slice(0, 6);

                                setOtp(value);

                            }}
                            inputMode="numeric"
                            maxLength="6"
                            required
                        />


                        <button
                            type="submit"
                            disabled={
                                loading ||
                                otp.length !== 6
                            }
                        >

                            {loading
                                ? "Verifying..."
                                : "Verify OTP"}

                        </button>


                        <button
                            type="button"
                            className="resend-button"
                            onClick={handleResendOTP}
                            disabled={resendLoading}
                        >

                            {resendLoading
                                ? "Sending..."
                                : "Resend OTP"}

                        </button>

                    </form>

                )}


                {/* =========================
                    SUCCESS MESSAGE
                ========================= */}

                {message && (

                    <p className="message">
                        {message}
                    </p>

                )}


                {/* =========================
                    ERROR MESSAGE
                ========================= */}

                {error && (

                    <p className="error">
                        {error}
                    </p>

                )}


                {/* =========================
                    LOGIN LINK
                ========================= */}

                {!otpSent && (

                    <p>
                        Already have an account?{" "}

                        <Link to="/login">
                            Login
                        </Link>
                    </p>

                )}

            </div>

        </div>
    );
}

export default Register;