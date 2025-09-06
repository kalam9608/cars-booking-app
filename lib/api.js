import axios from "axios";
import Cookies from "js-cookie";


export const handleSignup = async (data) => {
  try {
    const response = await axios.post(
      "http://localhost:8000/api/v1/users/register",
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data; // <-- return only data
  } catch (error) {
    console.error(
      "Signup error:",
      error.response ? error.response.data : error.message
    );
    throw error; // <-- propagate error so the caller can handle it
  }
};

export const handleLogin = async (data) => {
try {
    const response = await axios.post(
      "http://localhost:8000/api/v1/users/login",
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    // Cookies.set("accessToken", response.data.data.accessToken, { path: "/" });

    return response.data;
 
  } catch (error) {
    console.error(
      "Signup error:",
      error.response ? error.response.data : error.message
    );
    throw error; // <-- propagate error so the caller can handle it
  }
};


   // let formData = new FormData();
    // formData.append("userName", data.name);
    // formData.append("fullname", data.fullname);
    // formData.append("email", data.email);
    // formData.append("password", data.password);
    // formData.append("avatar", data.avatar[0]);
    // formData.append("coverImage", data.coverImage[0]);