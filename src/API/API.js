import axios from "axios";
import { TodoistApi } from "@doist/todoist-api-typescript";

export const PROD_API_URL = process.env.REACT_APP_API_BASE_URL;
export const PROD_AXIOS_INSTANCE = axios.create({
  baseURL: PROD_API_URL,
  timeout: 10000,
});
export const TD_API = new TodoistApi(process.env.TDIST_TOKEN);
