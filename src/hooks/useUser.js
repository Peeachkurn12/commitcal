import { useState, useEffect } from 'react';

export const useUser = () => {
  const [userName, setUserName] = useState(localStorage.getItem('commitcal_user') || '');

  const saveName = (name) => {
    localStorage.setItem('commitcal_user', name);
    setUserName(name);
  };

  return { userName, saveName };
};
