import axios from "axios";
import { useState, useCallback } from "react";

const useHttp = () => {
  const [error, setError] = useState(null);
  const sendRequest = useCallback(async (requestConfig, resData) => {
    setError(null);
    if (!requestConfig.url) {
      setError("Configure Firebase in .env and sign in again.");
      return;
    }
    try {
      const res = await axios({
        method: requestConfig.request,
        url: requestConfig.url,
        data: requestConfig.body,
        headers: requestConfig.header,
      });
      resData(res);
    } catch (err) {
      const message = err.response?.data?.error?.message || err.response?.data?.error || err.message;
      setError(typeof message === 'string' ? message : 'Request failed. Please try again.');
    }
  }, []);
  return { error, sendRequest };
};
export default useHttp;
