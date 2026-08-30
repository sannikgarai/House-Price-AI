import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";

function Navbar() {

    const navigate = useNavigate();


    const logout = async () => {

        await supabase.auth.signOut();

        navigate("/login");
    };


    return (

        <nav className="navbar">

            <h2>House Price AI</h2>


            <div>

                <button
                    onClick={() =>
                        navigate("/dashboard")
                    }
                >
                    Dashboard
                </button>


                <button
                    onClick={() =>
                        navigate("/history")
                    }
                >
                    History
                </button>


                <button onClick={logout}>
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;