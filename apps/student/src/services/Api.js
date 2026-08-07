import config from './apiConfig';


// services/api.js
export const fetchTrainees = async () => {
  const response = await fetch(`${config.apiBaseUrl}/trainee`);
  if (!response.ok) {
    throw new Error('Failed to fetch trainee');
  }
  return response.json();
};

export const fetchTrainers = async () => {
  const response = await fetch(`${config.apiBaseUrl}/trainers`);
  if (!response.ok) {
    throw new Error('Failed to fetch trainers');
  }
  return response.json();
};

export const fetchCourses = async () => {
  const response = await fetch(`${config.apiBaseUrl}/courses`);
  if (!response.ok) {
    throw new Error('Failed to fetch courses');
  }
  return response.json();
};

// services/Api.js
// services/Api.js or wherever your fetchContacts function is defined
export const fetchContacts = async () => {
  try {
    const response = await fetch(`${config.apiBaseUrl}/contacts`); // Adjust this if your port differs
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json(); // Parse response as JSON
    console.log('Contacts fetched from API:', data); // Log the data here to verify
    return data; // Ensure you're returning the fetched data

  } catch (error) {
    console.error('Error fetching contacts:', error);
    throw error;
  }
};









