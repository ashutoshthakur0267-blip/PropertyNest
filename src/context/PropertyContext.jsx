import { createContext, useContext, useState } from "react";

const PropertyContext = createContext();

export const PropertyProvider = ({ children }) => {
  const [properties, setProperties] = useState(
    JSON.parse(localStorage.getItem("properties")) || []
  );

  const addProperty = (property) => {
    const updatedProperties = [...properties, property];

    setProperties(updatedProperties);

    localStorage.setItem(
      "properties",
      JSON.stringify(updatedProperties)
    );
  };

  const deleteProperty = (id) => {
    const updatedProperties = properties.filter(
      (property) => property.id !== id
    );

    setProperties(updatedProperties);

    localStorage.setItem(
      "properties",
      JSON.stringify(updatedProperties)
    );
  };

  return (
    <PropertyContext.Provider
      value={{
        properties,
        addProperty,
        deleteProperty,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperty = () =>
  useContext(PropertyContext);