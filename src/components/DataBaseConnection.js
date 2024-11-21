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

export default RefreshAccessToken;
