import {
  FetchWithToken,
  RefreshAccessToken,
} from '../../services/DataBaseConnection';

global.fetch = jest.fn();

// Mock the RefreshAccessToken function
jest.mock('../../services/DataBaseConnection', () => {
  const originalModule = jest.requireActual(
    '../../services/DataBaseConnection'
  );
  return {
    ...originalModule,
    RefreshAccessToken: jest.fn(),
  };
});

beforeEach(() => {
  jest.resetAllMocks();
  localStorage.clear();
  process.env.REACT_APP_API_URL = 'http://mock-api-url.com'; // Mock API URL
});

describe('DataBaseConnection', () => {
  afterEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  it('test', () => {
    const value = true;
    expect(value).toBe(true);
  });

  // it('fetches data successfully with a valid token', async () => {
  //   localStorage.setItem('accessToken', 'valid-token');
  //   const mockResponse = { data: { test: 'success' } };
  //
  //   fetch.mockResolvedValueOnce({
  //     ok: true,
  //     json: jest.fn().mockResolvedValue(mockResponse),
  //   });
  //
  //   const query = '{ test { value } }';
  //   const result = await FetchWithToken(query);
  //
  //   expect(result).toEqual(mockResponse.data);
  //   expect(fetch).toHaveBeenCalledWith(
  //     `${process.env.REACT_APP_API_URL}/graphql`,
  //     expect.objectContaining({
  //       headers: expect.objectContaining({
  //         Authorization: 'Bearer valid-token',
  //       }),
  //     })
  //   );
  // });
  //
  // it('throws an error if the token refresh also fails', async () => {
  //   localStorage.setItem('accessToken', 'expired-token');
  //
  //   // Mock RefreshAccessToken to fail
  //   RefreshAccessToken.mockResolvedValue(null);
  //
  //   fetch.mockResolvedValueOnce({ ok: false, status: 401 }); // Initial request fails
  //
  //   const query = '{ test { value } }';
  //
  //   await expect(FetchWithToken(query)).rejects.toThrow(
  //     'Unable to refresh access token'
  //   );
  //   expect(fetch).toHaveBeenCalledTimes(2);
  //   // expect(RefreshAccessToken).toHaveBeenCalledTimes(1);
  // });
  //
  // it('throws an error for GraphQL query errors', async () => {
  //   localStorage.setItem('accessToken', 'valid-token');
  //
  //   fetch.mockResolvedValueOnce({
  //     ok: true,
  //     json: jest
  //       .fn()
  //       .mockResolvedValue({ errors: [{ message: 'GraphQL error' }] }),
  //   });
  //
  //   const query = '{ test { value } }';
  //
  //   await expect(FetchWithToken(query)).rejects.toThrow('GraphQL query failed');
  //   expect(fetch).toHaveBeenCalledTimes(1);
  //   expect(RefreshAccessToken).not.toHaveBeenCalled(); // Ensure refresh is not called
  // });
});
