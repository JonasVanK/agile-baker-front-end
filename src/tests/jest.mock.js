jest.mock('../components/DataBaseConnection', () => ({
  __esModule: true,
  default: jest.fn((query) => {
    if (query.includes('getProductsByDayOfWeek')) {
      return Promise.resolve({
        getProductsByDayOfWeek: [
          { id: 1, product_name: 'Bread', price: 2.5, day_of_week: 'Monday' },
        ],
      });
    }
    if (query.includes('getOrders')) {
      return Promise.resolve({
        getOrders: [
          {
            id: 1,
            price: 10,
            completed: false,
            order_date: '2024-11-25',
            products: [
              { id: 'p1', product_name: 'Bread', price: 5, amount: 2 },
            ],
          },
        ],
      });
    }
    return Promise.reject(new Error('Unknown query'));
  }),
}));
