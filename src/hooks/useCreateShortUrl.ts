import { createShortUrl } from '@/api/link/createShortUrl';
import { LinkDetails } from '@/types/api';
import { useMutation } from '@tanstack/react-query';

export const useCreateShortUrl = () => {
  return useMutation({
    mutationKey: ['createShortUrl'],
    mutationFn: (linkDetails: LinkDetails) => createShortUrl(linkDetails),
  });
};
