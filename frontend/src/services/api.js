const API_URL = import.meta.env.VITE_API_URL;

export async function predictHousePrice(houseData) {

    const response = await fetch(
        `${API_URL}/predict`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(houseData)
        }
    );

    if (!response.ok) {

        const errorText = await response.text();

        throw new Error(
            errorText || "Prediction failed"
        );
    }

    return await response.json();
}