import axios from 'axios';

// const user = useSelector((store)=>store.user.user)

const axiosInstance = axios.create({
  // baseURL: `${window.location.protocol}//${window.location.hostname}/api`,
  baseURL: process.env.REACT_APP_BASE_URL,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Custom-Header': 'YourValue',
  },

});

axiosInstance.interceptors.request.use(
  (config) => {
    const data = JSON.parse(localStorage.getItem('user'));
    const token = data?.access_token
    console.log(token)
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    } else {
      console.log('No token found in localStorage');
    }
    return config;
  },
  (error) => {
   
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    
    if (error.response && error.response.status === 401) {
      const currentPath = window.location.pathname;
      if (currentPath !== '/login') {
        window.location.href = '/login';
      }
  

      localStorage.removeItem('token');
   

     
    }
    
    console.error('Response error:', error);
    return Promise.reject(error);
  }
);

export const getPurchaseCategory = "/inventory/get_item_category";
export const getPurchaseItems = "/inventory/get_items";
export const getPurchaseVendors = "/inventory/get_item_vendors";
export const getSaleConsumerRoomNum = "/inventory/active_occupancy"

export default axiosInstance;
