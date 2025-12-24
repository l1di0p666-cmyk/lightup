import type { LmsData } from './types';

// This file mocks the data that would be fetched from the LMS API.
const mockLmsData: LmsData = {
  schoolFee: 250, // Annual school fee in a base currency (e.g., EUR)
};

// Mock function to get base school fee
export async function getSchoolFee(): Promise<number> {
  // In a real application, this would be a fetch call to the LMS API.
  // e.g., const response = await fetch('https://lms.api/school-fee');
  // const data = await response.json();
  // return data.schoolFee;
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockLmsData.schoolFee);
    }, 500); // Simulate network delay
  });
}

// Mock function to get details of the assigned child
export async function getAssignedChildInfo(sponsorId: string) {
    // This would fetch info for the newly assigned child from the LMS.
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                name: 'Fatimata',
                age: 8,
                level: 'CE1',
                situation: 'Fatimata est une élève brillante et curieuse qui aime la lecture.'
            });
        }, 800);
    });
}
