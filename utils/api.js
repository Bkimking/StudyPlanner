// utils/api.js
export const API_URL = 'https://studplanner.kenswedtechclub.org/backend/api/auth.php';

// Login API function
export const login = async (stud_id, password) => {
    try {
        const response = await fetch(`${API_URL}?action=login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ stud_id, password }),
        });

        // Log and check if the response status is OK
        if (!response.ok) {
            console.error(`HTTP error! status: ${response.status}`);
            return { error: `HTTP error: ${response.status}` };
        }

        // Attempt to read the response as text to debug unexpected responses
        const contentType = response.headers.get("content-type");
        const responseText = await response.text();
        console.log("Raw Response Text:", responseText);

        // Parse only if content type is JSON
        if (contentType && contentType.includes("application/json")) {
            return JSON.parse(responseText);
        } else {
            throw new Error("Server returned a non-JSON response");
        }
    } catch (error) {
        console.error('Login error:', error.message);
        return { error: 'An error occurred during login. Please try again.' };
    }
};
