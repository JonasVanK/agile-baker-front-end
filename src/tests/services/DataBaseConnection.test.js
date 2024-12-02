import {
  FetchWithToken,
  RefreshAccessToken,
} from '../../services/DataBaseConnection';

global.fetch = jest.fn();

describe('DataBaseConnection', () => {
  afterEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  describe('RefreshAccessToken', () => {
    it('refreshes the token successfully', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValue({ accessToken: 'new-token' }),
      });

      const token = await RefreshAccessToken();

      expect(token).toBe('new-token');
      expect(localStorage.getItem('accessToken')).toBe('new-token');
      expect(fetch).toHaveBeenCalledWith(
        `${process.env.REACT_APP_API_URL}/refresh-token`,
        {
          method: 'POST',
          credentials: 'include',
        }
      );
    });

    it('returns null when the token refresh fails', async () => {
      fetch.mockResolvedValueOnce({ ok: false });

      const token = await RefreshAccessToken();

      expect(token).toBeNull();
      expect(fetch).toHaveBeenCalled();
    });
  });

  describe('FetchWithToken', () => {
    it('fetches data successfully with a valid token', async () => {
      localStorage.setItem('accessToken', 'valid-token');
      const mockResponse = { data: { test: 'success' } };

      fetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValue(mockResponse),
      });

      const query = '{ test { value } }';
      const result = await FetchWithToken(query);

      expect(result).toEqual(mockResponse.data);
      expect(fetch).toHaveBeenCalledWith(
        `${process.env.REACT_APP_API_URL}/graphql`,
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer valid-token',
          }),
        })
      );
    });

    it('refreshes the token and retries the request on a 401 response', async () => {
      localStorage.setItem('accessToken', 'expired-token');

      fetch
        .mockResolvedValueOnce({ ok: false, status: 401 }) // First request fails
        .mockResolvedValueOnce({
          ok: true,
          json: jest.fn().mockResolvedValue({ accessToken: 'new-token' }),
        }) // Token refresh
        .mockResolvedValueOnce({
          ok: true,
          json: jest.fn().mockResolvedValue({ data: { test: 'success' } }),
        }); // Retry succeeds

      const query = '{ test { value } }';
      const result = await FetchWithToken(query);

      expect(result).toEqual({ test: 'success' });
      expect(localStorage.getItem('accessToken')).toBe('new-token');
      expect(fetch).toHaveBeenCalledTimes(3);
    });

    it('throws an error if the token refresh also fails', async () => {
      localStorage.setItem('accessToken', 'expired-token');

      fetch
        .mockResolvedValueOnce({ ok: false, status: 401 }) // Initial request fails
        .mockResolvedValueOnce({ ok: false }); // Token refresh fails

      const query = '{ test { value } }';

      await expect(FetchWithToken(query)).rejects.toThrow(
        'Unable to refresh access token'
      );
      expect(fetch).toHaveBeenCalledTimes(2);
    });

    it('throws an error for GraphQL query errors', async () => {
      localStorage.setItem('accessToken', 'valid-token');

      fetch.mockResolvedValueOnce({
        ok: true,
        json: jest
          .fn()
          .mockResolvedValue({ errors: [{ message: 'GraphQL error' }] }),
      });

      const query = '{ test { value } }';

      await expect(FetchWithToken(query)).rejects.toThrow(
        'GraphQL query failed'
      );
    });
  });
});
