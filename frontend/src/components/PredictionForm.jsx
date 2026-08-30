import { useState } from "react";

import { predictHousePrice }
    from "../services/api";

import { supabase }
    from "../services/supabase";


function PredictionForm() {

    const [form, setForm] = useState({

        avg_area_income: "",

        avg_area_house_age: "",

        avg_area_number_of_rooms: "",

        avg_area_number_of_bedrooms: "",

        area_population: ""

    });


    const [prediction, setPrediction] =
        useState(null);


    const [loading, setLoading] =
        useState(false);


    const [error, setError] =
        useState("");


    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });
    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setPrediction(null);

        setError("");


        try {

            const houseData = {

                avg_area_income:
                    Number(form.avg_area_income),

                avg_area_house_age:
                    Number(form.avg_area_house_age),

                avg_area_number_of_rooms:
                    Number(form.avg_area_number_of_rooms),

                avg_area_number_of_bedrooms:
                    Number(form.avg_area_number_of_bedrooms),

                area_population:
                    Number(form.area_population)

            };


            // =================================
            // Send to FastAPI
            // =================================

            const result =
                await predictHousePrice(houseData);


            const predictedPrice =
                result.predicted_price;


            setPrediction(predictedPrice);


            // =================================
            // Get logged-in user
            // =================================

            const {

                data: { user }

            } = await supabase.auth.getUser();


            if (!user) {

                throw new Error(
                    "User is not logged in"
                );
            }


            // =================================
            // Save prediction
            // =================================

            const { error: databaseError } =
                await supabase
                    .from("predictions")
                    .insert({

                        user_id: user.id,

                        avg_area_income:
                            houseData.avg_area_income,

                        avg_area_house_age:
                            houseData.avg_area_house_age,

                        avg_area_number_of_rooms:
                            houseData.avg_area_number_of_rooms,

                        avg_area_number_of_bedrooms:
                            houseData.avg_area_number_of_bedrooms,

                        area_population:
                            houseData.area_population,

                        prediction:
                            predictedPrice

                    });


            if (databaseError) {

                throw databaseError;
            }


        } catch (error) {

            console.error(error);

            setError(
                error.message ||
                "Something went wrong"
            );

        } finally {

            setLoading(false);
        }
    };


    return (

        <div className="prediction-card">

            <h2>
                Enter House Details
            </h2>


            <form onSubmit={handleSubmit}>

                <label>
                    Average Area Income
                </label>

                <input
                    type="number"
                    step="any"
                    name="avg_area_income"
                    placeholder="79545.45857"
                    value={form.avg_area_income}
                    onChange={handleChange}
                    required
                />


                <label>
                    Average Area House Age
                </label>

                <input
                    type="number"
                    step="any"
                    name="avg_area_house_age"
                    placeholder="5.682861"
                    value={form.avg_area_house_age}
                    onChange={handleChange}
                    required
                />


                <label>
                    Average Area Number of Rooms
                </label>

                <input
                    type="number"
                    step="any"
                    name="avg_area_number_of_rooms"
                    placeholder="7.009188"
                    value={form.avg_area_number_of_rooms}
                    onChange={handleChange}
                    required
                />


                <label>
                    Average Area Number of Bedrooms
                </label>

                <input
                    type="number"
                    step="any"
                    name="avg_area_number_of_bedrooms"
                    placeholder="4"
                    value={form.avg_area_number_of_bedrooms}
                    onChange={handleChange}
                    required
                />


                <label>
                    Area Population
                </label>

                <input
                    type="number"
                    step="any"
                    name="area_population"
                    placeholder="23086.80050"
                    value={form.area_population}
                    onChange={handleChange}
                    required
                />


                <button
                    type="submit"
                    disabled={loading}
                >

                    {loading
                        ? "Predicting..."
                        : "Predict House Price"}

                </button>

            </form>


            {prediction !== null && (

                <div className="result">

                    <h3>
                        Predicted House Price
                    </h3>


                    <h1>

                        $
                        {Number(prediction)
                            .toLocaleString(
                                "en-US",
                                {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                }
                            )}

                    </h1>

                </div>

            )}


            {error && (

                <p className="error">
                    {error}
                </p>

            )}

        </div>
    );
}

export default PredictionForm;