import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import { supabase }
    from "../services/supabase";


function History() {

    const [history, setHistory] =
        useState([]);

    const [loading, setLoading] =
        useState(true);


    useEffect(() => {

        loadHistory();

    }, []);


    const loadHistory = async () => {

        const {

            data: { user }

        } = await supabase.auth.getUser();


        if (!user) {

            setLoading(false);

            return;
        }


        const { data, error } =
            await supabase
                .from("predictions")
                .select("*")
                .eq("user_id", user.id)
                .order(
                    "created_at",
                    {
                        ascending: false
                    }
                );


        if (error) {

            console.error(error);

        } else {

            setHistory(data || []);
        }


        setLoading(false);
    };


    return (

        <>

            <Navbar />


            <main className="dashboard">

                <h1>
                    Prediction History
                </h1>


                {loading && (
                    <p>Loading...</p>
                )}


                {!loading &&
                    history.length === 0 && (

                        <p>
                            No predictions found.
                        </p>
                    )}


                {history.map((item) => (

                    <div
                        className="history-card"
                        key={item.id}
                    >

                        <p>
                            <strong>
                                Average Area Income:
                            </strong>{" "}
                            {Number(
                                item.avg_area_income
                            ).toLocaleString()}
                        </p>


                        <p>
                            <strong>
                                Average House Age:
                            </strong>{" "}
                            {item.avg_area_house_age}
                        </p>


                        <p>
                            <strong>
                                Average Number of Rooms:
                            </strong>{" "}
                            {item.avg_area_number_of_rooms}
                        </p>


                        <p>
                            <strong>
                                Average Number of Bedrooms:
                            </strong>{" "}
                            {item.avg_area_number_of_bedrooms}
                        </p>


                        <p>
                            <strong>
                                Area Population:
                            </strong>{" "}
                            {Number(
                                item.area_population
                            ).toLocaleString()}
                        </p>


                        <h2>

                            $
                            {Number(
                                item.prediction
                            ).toLocaleString(
                                "en-US",
                                {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                }
                            )}

                        </h2>


                        <small>

                            {new Date(
                                item.created_at
                            ).toLocaleString()}

                        </small>

                    </div>

                ))}

            </main>

        </>
    );
}

export default History;