import { useState } from "react";

const useArray = (valorinicial = []) => {
  const [array, setArray] = useState(valorinicial);

  const add = (item) => {
    setArray((prevArray) => [...prevArray, item]);
  };

  const removeById = (id) => {
    setArray((prevArray) => prevArray.filter((item) => item.id !== id));
  };

  const clear = () => {
    setArray([]);
  };

  return [array, { add, removeById, clear }];
};

export default useArray;
