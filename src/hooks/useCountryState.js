import { useEffect, useState } from "react";
import { getCountries, getStates } from "@/services/master.service";

const useCountryState = (countryId, setValue) => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadCountries = async () => {
      setLoading(true);

      try {
        const data = await getCountries();
        setCountries(data);
      } finally {
        setLoading(false);
      }
    };

    loadCountries();
  }, []);

  useEffect(() => {
    const loadStates = async () => {
      setValue("stateid", "");
      setStates([]);

      if (!countryId) return;

      try {
        const data = await getStates(countryId);
        setStates(data);
      } catch {
        setStates([]);
      }
    };

    loadStates();
  }, [countryId, setValue]);

  return {
    countries,
    states,
    loading,
  };
};

export default useCountryState;
