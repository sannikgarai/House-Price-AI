import Navbar from "../components/Navbar";
import PredictionForm from "../components/PredictionForm";

function Dashboard() {

    return (

        <>

            <Navbar />


            <main className="dashboard">

                <h1>
                    House Price Prediction
                </h1>


                <p>
                    Enter the house information
                    to predict its price.
                </p>


                <PredictionForm />

            </main>

        </>
    );
}

export default Dashboard;