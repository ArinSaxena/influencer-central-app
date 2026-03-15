import { IMAGE_URLS } from '@/assets/imageUrl/imageurls';
import { AuthStackColors } from '@/theme/colors';

export const InfluencerImages = [
  {
    id: 1,
    image: IMAGE_URLS.influencerOneImage,
  },
  {
    id: 2,
    image: IMAGE_URLS.influencerImageTwo,
  },
  {
    id: 3,
    image: IMAGE_URLS.influencerImageThree,
  },
]; 

export const getLoadingProgress = (activeIndex: number): number => {
  const progressStates = [33, 66, 100];
  return progressStates[activeIndex] || 0;
};

export const splashScreenDynamicItems = [
  {
    id: 1,
    title: 'Affiliate',
    backgroundColor: AuthStackColors.SPLASH_SCREEN_ONE,
  },
  {
    id: 2,
    title: 'Earnings',
    backgroundColor: AuthStackColors.SPLASH_SCREEN_TWO,
  },

  {
    id: 3,
    title: 'Influencer',
    backgroundColor: AuthStackColors.SPLASH_SCREEN_THREE,
  },
];
