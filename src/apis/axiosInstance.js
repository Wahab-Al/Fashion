import axios from "axios";


const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  // The API authenticates with an HttpOnly cookie, so cross-port local requests
  // must explicitly include browser credentials.
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
})


// Response interceptor, handle 401 globally
axiosInstance.interceptors.response.use((response)=> response,
  (error)=>{
    // React StrictMode intentionally aborts the first effect request in development.
    // Preserve Axios cancellation errors so callers can ignore them correctly.
    if (axios.isCancel(error) || error.code === 'ERR_CANCELED') {
      return Promise.reject(error)
    }

    if(!error.response){
      console.error('Network error, no response from server')
      return Promise.reject(new Error('Network error, check your connection'))
    }
    return Promise.reject(error)
  }
)


export default axiosInstance
