import {apiRequest} from './apiClient.js';export const getProfile=()=>apiRequest('/users/me');export const updateProfile=data=>apiRequest('/users/me',{method:'PATCH',body:JSON.stringify(data)});
