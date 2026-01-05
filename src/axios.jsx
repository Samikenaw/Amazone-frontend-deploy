import axios from "axios";

const instance = axios.create({
  // baseURL: "http://127.0.0.1:5002/clone-a9aad/us-central1/api",
  // deployed on render  base url 
   baseURL: https://amazon-api-deploy-m7iu.onrender.com/
});

export default instance;
