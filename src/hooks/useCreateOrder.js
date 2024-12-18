import { useEffect, useState } from 'react';
import { FetchWithToken } from '../services/DataBaseConnection';

const useCreateOrder = (
  price,
  date,
  firstName,
  lastName,
  employeeId,
  products
) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const query = `
          query mutation {
            createOrder(order: {
              price: ${price},
              paid: false,
              completed: false,
              order_date: "${date}",
              first_name: "${firstName}",
              last_name: "${lastName}",
              employee_id: "${employeeId}",
              products: ${products},
            })
          }
        `;
        await FetchWithToken(query);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    fetchProducts();
  });

  return { loading, error };
};

export default useCreateOrder;
