// __mocks__/DataBaseConnection.js
export const FetchWithToken = jest.fn(async (query) => {
  if (query.includes('getProductsByDayOfWeek')) {
    return {
      getProductsByDayOfWeek: [
        {
          id: 1,
          product_name: 'Bread',
          price: 2.5,
          image: '/images/bread1.jpg',
        },
        {
          id: 2,
          product_name: 'Croissant',
          price: 1.2,
          image: '/images/bread2.jpg',
        },
      ],
    };
  }
  if (query.includes('getEmployees')) {
    return {
      getEmployees: [
        {
          id: 1,
          first_name: 'John',
          last_name: 'Doe',
          image: '/images/john_doe.png',
        },
        {
          id: 2,
          first_name: 'Jane',
          last_name: 'Smith',
          image: '/images/jane_smith.png',
        },
      ],
    };
  }
  throw new Error('Unknown query');
});
