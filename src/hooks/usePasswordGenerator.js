import { useState, useCallback } from 'react';

export const usePasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const generatePassword = useCallback((checkboxData, length) => {
    let charset = '';
    let generatedPassword = '';

    // Filter out the selected options
    const selectedOptions = checkboxData.filter((checkbox) => checkbox.state);

    if (selectedOptions.length === 0) {
      setErrorMessage('Select at least one option!');
      setPassword('');
      return;
    }

    // Build the character set based on selections
    selectedOptions.forEach((option) => {
      switch (option.title) {
        case 'Include Uppercase Letters':
          charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
          break;
        case 'Include Lowercase Letters':
          charset += 'abcdefghijklmnopqrstuvwxyz';
          break;
        case 'Include Numbers':
          charset += '0123456789';
          break;
        case 'Include Symbols':
          charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';
          break;
        default:
          break;
      }
    });

    // Generate the random password
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      generatedPassword += charset[randomIndex];
    }

    setPassword(generatedPassword);
    setErrorMessage('');
  }, []);

  return { password, errorMessage, generatePassword };
};