export interface Category {
  name: string;
  icon: string;
}

export type CategorySelectionProps = {
  selectedCategories: string[];
  toggleCategory: (categoryName: string) => void;
  categories: Category[][];
};
