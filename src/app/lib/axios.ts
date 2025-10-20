// import axios from 'axios';
// import message from 'antd/lib/message';
// import { setCookie } from 'cookies-next';
// import { v1ErrorResponse } from '../../../type';

// const AUTH_TOKEN = 'auth_token';
// const USER_INFO = 'user_info';
// const baseURL = process.env.NEXT_PUBLIC_API_URL;

// export const api = axios.create({
//     baseURL,
//     timeout: 10000,
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   });

//   api.interceptors.request.use(async (config) => {
//     const token = getItem(AUTH_TOKEN);
//     config.headers['Access-Control-Allow-Credentials'] = process.env.NEXT_PUBLIC_ACCESS_CONTROL_ALLOW_CREDENTIALS;
//     config.headers['Access-Control-Allow-Origin'] = process.env.NEXT_PUBLIC_ACCESS_CONTROL_ALLOW_ORIGIN;
//     config.headers['Access-Control-Allow-Headers'] = process.env.NEXT_PUBLIC_ACCESS_CONTROL_ALLOW_HEADERS;
//     config.headers['Access-Control-Max-Age'] = 86400;
  
//     if (token) {
//       config.headers['Authorization'] = `Bearer ${token}`;
//     }
  
//     return config;
//   });
  
//   api.interceptors.response.use(
//     (response) => {
//       if (response.data.data?.user?.jwt_token) {
//         setCookie(AUTH_TOKEN, response.data['token']);
//       }
//       return response;
//     },
//     (error) => {
//       if (error.response.status === 401) {
//         window.location.href = '/auth/login';
//       } else if (error.code === 'ERR_NETWORK') {
//         window.location.href = '/500';
//       } else {
//         let errorResponse: v1ErrorResponse = {
//           status_code: error.response.status_code,
//           message: error.code,
//           body: error.message,
//         };
  
//         if (error.response.data) {
//           const errorData = error.response.data;
//           const errorMessage = errorData?.data?.error.message;
//           const errorStatusCode = errorData?.data?.error.status_code;
//           errorResponse = {
//             status_code: errorStatusCode,
//             message: error.code,
//             body: errorMessage,
//           };
//         } else {
//           message.error(error.message);
//         }
  
//         return Promise.reject(errorResponse);
//       }
//     }
//   );
  

// const getStorage = (key: any) => {
//     if (typeof window !== 'undefined') {
//       const data = window.sessionStorage.getItem(key);
//       return data ? JSON.parse(data) : {}; 
//     }
//   }

// const getItem = (key:any) => {
//     const storage = getStorage(USER_INFO) ?? {};
//     if (typeof storage[key] !== 'undefined') {
//       return storage[key];
//     }
//   }
