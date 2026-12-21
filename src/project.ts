// Project: Generics API Response Handler

// write a interface for the API response
interface ApiResponse<T> {
    status: number;
    message: string;
    data: T;
}

// write a function to handle the API response
function handleApiResponse<T>(response: ApiResponse<T>): T {
    if (response.status === 200) {
        console.log("Success:", response.data);
        return response.data;
    } else {
        throw new Error(`Error ${response.status}: ${response.message}`);
    }
}

// Example usage of the handleApiResponse function
const userResponse = handleApiResponse<string>({
    status: 200,
    message: "User data fetched successfully",
    data: "data for user",
});

const productResponse = handleApiResponse<{ title: string; price: number}>({
    status: 200,
    message: "Product data fetched successfully",
    data: {
        title: "IPhone 15 pro max",
        price: 1099,
    }
})