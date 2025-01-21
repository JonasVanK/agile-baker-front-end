import { useEffect, useState } from 'react';
import { FetchWithToken } from '../services/DataBaseConnection';
import { dutchToEnglishDayOfWeek } from '../utils/DayOfWeek';

const useFetchProducts = (dayOfWeek) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const translatedDayOfWeek = dutchToEnglishDayOfWeek(dayOfWeek);
        const query = `
          query {
            getProductsByDayOfWeek(day_of_week: "${translatedDayOfWeek}") {
              id
              product_name
              price
              image
              day_of_week
            }
          }
        `;
        const data = await FetchWithToken(query);
        setProducts(data.getProductsByDayOfWeek);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    fetchProducts();
  }, [dayOfWeek]);

  return { products, loading, error };
};

export default useFetchProducts;
