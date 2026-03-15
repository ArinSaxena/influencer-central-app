import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { CategorySelectionProps } from './CategorySelection.types';

import { styles } from './CategorySelection.styles';
const CategorySelection: React.FC<CategorySelectionProps> = ({
  selectedCategories,
  toggleCategory,
  categories,
}) => {
  return (
    <View>
      <Text style={styles.title}>Select your category</Text>

      <View style={styles.categoryGrid}>
        {categories.map((row, rowIndex) => (
          <View style={styles.categoryRow} key={rowIndex}>
            {row.map((category) => {
              const isSelected = selectedCategories.includes(category.name);
              return (
                <TouchableOpacity
                  key={category.name}
                  onPress={() => toggleCategory(category.name)}
                  style={[styles.categoryItem, isSelected && styles.categoryItemSelected]}
                >
                  <Text style={styles.categoryIcon}>{category.icon}</Text>
                  <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>
                    {category.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
};

export default CategorySelection;
