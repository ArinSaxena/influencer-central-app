import { useState } from 'react';

export const useCreateProductLink = () => {
  const handleCreateProductLink = (linkDetails: string) => {
    return `https://aiyana.io/${linkDetails}`;
  };

  return { handleCreateProductLink };
};
