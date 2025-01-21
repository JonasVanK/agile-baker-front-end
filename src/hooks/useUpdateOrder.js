import { useState } from 'react';
import { FetchWithToken } from '../services/DataBaseConnection';

const useUpdateOrder = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const updateOrder = async (orderId, employeeId, paymentType) => {
    setLoading(true);
    setError(false);
    try {
      const query = `
          mutation {
            updateOrderCompleted(orderCompletedUpdate: {
              id: ${orderId},
              payment_type: ${paymentType},
              employee_id: ${employeeId},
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

  return { updateOrder, loading, error };
};

export default useUpdateOrder;
