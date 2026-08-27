import {apiRequest} from '../../../services/apiClient.js';export const checkDevice=identifier=>apiRequest('/verification/check',{method:'POST',body:JSON.stringify({identifier})});
