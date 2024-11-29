// src/services/apiService.js

// Refresh the access token
export const RefreshAccessToken = async () => {
  try {
    const apiUrl = process.env.REACT_APP_API_URL || '';
    if (!apiUrl) {
      throw new Error('API URL is not defined in environment variables');
    }

    const response = await fetch(`${apiUrl}/refresh-token`, {
      method: 'POST',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error(`Token refresh failed with status: ${response.status}`);
    }

    const { accessToken } = await response.json();
    localStorage.setItem('accessToken', accessToken);

    return accessToken;
  } catch (err) {
    console.error('Error refreshing access token:', err.message || err);
    return null;
  }
};

// Fetch data with token handling
export const FetchWithToken = async (query, additionalHeaders = {}) => {
  try {
    const apiUrl = process.env.REACT_APP_API_URL || '';
    if (!apiUrl) {
      throw new Error('API URL is not defined in environment variables');
    }

    let accessToken = localStorage.getItem('accessToken');
    if (!accessToken) {
      console.warn('Access token not found in local storage');
    }

    const response = await fetch(`${apiUrl}/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${accessToken}`,
        ...additionalHeaders,
      },
      body: JSON.stringify({ query }),
      credentials: 'include',
    });

    // Handle unauthorized requests (401)
    if (response.status === 401) {
      console.warn('Access token expired or invalid. Attempting to refresh...');
      accessToken = await RefreshAccessToken();

      if (accessToken) {
        return FetchWithToken(query, additionalHeaders); // Retry with refreshed token
      } else {
        throw new Error('Unable to refresh access token.');
      }
    }

    if (!response.ok) {
      throw new Error(`Fetch failed with status: ${response.status}`);
    }

    const result = await response.json();

    if (result.errors) {
      throw new Error(`GraphQL query failed: ${JSON.stringify(result.errors)}`);
    }

    return result.data;
  } catch (err) {
    console.error('Error fetching data with token:', err.message || err);
    throw err;
  }
};
