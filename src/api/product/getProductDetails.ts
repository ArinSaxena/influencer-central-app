import axios from 'axios';

export const getProductDetails = async (productUrl: string) => {
  try {
    const response = await axios.get(`https://scrapper.faym.co/resolve2?url=${productUrl}`);
    return response;
  } catch (error) {
    throw new Error('Failed to get product details');
  }
};
