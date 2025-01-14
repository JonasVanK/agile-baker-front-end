import { useState } from 'react';
import { FetchWithToken } from '../services/DataBaseConnection';

const useCreateOrder = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const createOrder = async (
    price,
    date,
    firstName,
    lastName,
    employeeId,
    products
  ) => {
    setLoading(true);
    setError(false);
    try {
      const productsString = products
        .map((product) => `{ id: ${product.id}, amount: ${product.amount} }`)
        .join(', ');
      const query = `
          mutation {
            createOrder(order: {
              price: ${price},
              paid: false,
              completed: false,
              order_date: "${date}",
              first_name: "${firstName}",
              last_name: "${lastName}",
              employee_id: "${employeeId}",
            products: [${productsString}],
            })
            { id }
          }
        `;
      await FetchWithToken(query);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return { createOrder, loading, error };
};

export default useCreateOrder;
