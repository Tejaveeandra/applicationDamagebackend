// // src/Bakend/apis.js
// import axios from "axios";

// const API_BASE_URL = "http://localhost:8080/api";

// export const getApplicationStatus = async () => {
//   try {
//     const response = await axios.get(`${API_BASE_URL}/application-status/view`, {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     if (response && response.data) {
//       return response.data; // ✅ always returns your JSON array
//     } else {
//       throw new Error("Invalid API response");
//     }
//   } catch (error) {
//     console.error("Error fetching application status:", error);
//     throw error;
//   }
// };
// src/Bakend/apis.js
// src/Bakend/apis.js

// src/Bakend/apis.js
// src/Bakend/apis.js
// src/Bakend/apis.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

export const getProEmployees = async (campusId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/applications/pro-employees/${campusId}`, {
      headers: { "Content-Type": "application/json" },
    });
    console.log(`Pro Employees Response for campusId ${campusId}:`, response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching pro employees:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    throw error;
  }
};

export const getZones = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/applications/zones`, {
      headers: { "Content-Type": "application/json" },
    });
    console.log("Zones Response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching zones:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    throw error;
  }
};

export const getDgmEmployees = async (zoneId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/applications/by-dgm/${zoneId}`, {
      headers: { "Content-Type": "application/json" },
    });
    console.log(`DGM Employees Response for zoneId ${zoneId}:`, response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching dgm employees:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    throw error;
  }
};

export const getCampuses = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/applications/campuses`, {
      headers: { "Content-Type": "application/json" },
    });
    console.log("Campuses Response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching campuses:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    throw error;
  }
};

export const getStatuses = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/applications/statuses`, {
      headers: { "Content-Type": "application/json" },
    });
    console.log("Statuses Response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching statuses:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    throw error;
  }
};

export const getApplicationDetails = async (applicationNo) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/applications/${applicationNo}`, {
      headers: { "Content-Type": "application/json" },
    });
    console.log(`Application Details Response for ${applicationNo}:`, response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching application details:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    throw error;
  }
};

export const getApplicationStatus = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/application-status/view`, {
      headers: { "Content-Type": "application/json" },
    });
    console.log("Application Status Response:", response.data);
    if (response && response.data) {
      return response.data;
    } else {
      throw new Error("Invalid API response");
    }
  } catch (error) {
    console.error("Error fetching application status:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    throw error;
  }
};

export const submitApplicationStatus = async (data) => {
  try {
    // Ensure all required fields are present to help backend identify a unique record
    if (!data.applicationNo || !data.statusId || !data.campusId || !data.proId || !data.zoneId || !data.dgmEmpId) {
      throw new Error("Missing required fields in submission data");
    }

    const response = await axios.post(`${API_BASE_URL}/applications/status`, data, {
      headers: { "Content-Type": "application/json" },
    });
    console.log("Submit Application Status Response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Submit error:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    // Check for the specific duplicate result error and enhance the error message
    if (error.response?.status === 400 && error.response?.data?.includes("Query did not return a unique result")) {
      throw new Error(`Submission failed: Multiple statuses found for applicationNo ${data.applicationNo}. Please contact support to resolve duplicates.`);
    }
    throw error;
  }
};