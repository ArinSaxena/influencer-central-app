export interface LinkCardProps {
  title: string;
  description?: string;
  url: string;
  linkDate: string;
  onLinkCopy: () => void;
  onLinkShare: () => void;
}
