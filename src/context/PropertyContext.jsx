import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getMyProperties,
  createProperty,
  deleteProperty as deletePropertyAPI,
  updateProperty as updatePropertyAPI,
} from "../services/propertyService";

const PropertyContext = createContext();

export const PropertyProvider = ({
  children,
}) => {
  const [properties, setProperties] =
    useState([]);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const data =
        await getMyProperties();

      setProperties(data);
    } catch (error) {
      console.error(error);
    }
  };

  const addProperty = async (
    propertyData
  ) => {
    try {
      const newProperty =
        await createProperty(
          propertyData
        );

      setProperties((prev) => [
        ...prev,
        newProperty,
      ]);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteProperty = async (
    id
  ) => {
    try {
      await deletePropertyAPI(id);

      setProperties((prev) =>
        prev.filter(
          (property) =>
            property._id !== id
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const updateProperty = async (
    updatedProperty
  ) => {
    try {
      const updated =
        await updatePropertyAPI(
          updatedProperty._id,
          updatedProperty
        );

      setProperties((prev) =>
        prev.map((property) =>
          property._id === updated._id
            ? updated
            : property
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <PropertyContext.Provider
      value={{
        properties,
        addProperty,
        deleteProperty,
        updateProperty,
        fetchProperties,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperty = () =>
  useContext(PropertyContext);