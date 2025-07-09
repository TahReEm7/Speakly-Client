import axios from 'axios';

export const saveUserToDb = async (user) => {
  const userInfo = {
    name: user.displayName || 'Anonymous',
    email: user.email,
    photo: user.photoURL || '',
    badge: 'bronze',
    role: 'user',
    createdAt: new Date()
  };

  try {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/users`, userInfo);
    return res.data;
  } catch (err) {
    console.error("Error saving user:", err);
  }
};
