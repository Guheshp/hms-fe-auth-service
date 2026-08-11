import axios from "axios";

const BASE_URL = "http://localhost:3003/api";

const fetchData = async ({
  url,
  method = "POST",
  body = null,
  headers = {},
}) => {
  try {
    const response = await axios({
      url: `${BASE_URL}${url}`,
      method,
      data: body,
      headers,
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export default fetchData;
