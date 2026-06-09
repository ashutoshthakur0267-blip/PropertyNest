import axios from "axios";

const API_URL =
  "http://localhost:5000/api/properties";

const getToken = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return user?.token;
};

export const getProperties = async () => {
  const response = await axios.get(
    API_URL
  );

  return response.data;
};
export const getMyProperties =
  async () => {
    const response =
      await axios.get(
        `${API_URL}/my-properties`,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

    return response.data;
  };

export const createProperty = async (
  propertyData
) => {
  const response = await axios.post(
    API_URL,
    propertyData,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    }
  );

  return response.data;
};

export const deleteProperty = async (
  id
) => {
  await axios.delete(
    `${API_URL}/${id}`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    }
  );
};

export const updateProperty = async (
  id,
  propertyData
) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    propertyData,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    }
  );

  return response.data;
};