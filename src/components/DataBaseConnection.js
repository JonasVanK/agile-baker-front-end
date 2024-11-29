const RefreshAccessToken = async (navigate) => {
  try {
    const response = await fetch(
      `${process.env.REACT_APP_API_URL}/refresh-tokens`,
      {
        method: 'POST',
        credentials: 'include',
      }
    );

    if (!response.ok) {
      throw new Error('Failed to refresh token');
    }

    const { accessToken } = await response.json();
    localStorage.setItem('accessToken', accessToken);
    return accessToken;
  } catch (err) {
    console.error('Error refreshing token:', err);
    navigate('/');
    return null;
  }
};

const FetchWithToken = async (query) => {
  try {
    const accessToken = localStorage.getItem('accessToken');

    const response = await fetch(`${process.env.REACT_APP_API_URL}/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ query }),
      credentials: 'include',
    });

    if (response.status === 401) {
      const newAccessToken = await RefreshAccessToken();
      if (newAccessToken) {
        return FetchWithToken(query);
      } else {
        throw new Error('Unable to refresh token');
      }
    }

    const result = await response.json();
    if (result.errors) {
      throw new Error('GraphQL query failed');
    }

    return result.data;
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export default FetchWithToken;
