import { StyleSheet } from "react-native"


export const styles = StyleSheet.create({
title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    color: '#000',
    marginBottom: 30,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 5,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 12,
    gap: 20,
  },

  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    backgroundColor: '#fff',
  },

  categoryItemSelected: {
    borderColor: '#FF3D00',
    backgroundColor: '#FFF5F3',
  },
    categoryIcon: {
    fontSize: 18,
    marginRight: 6,
  },

  categoryText: {
    fontSize: 16,
    color: '#333',
  },

  categoryTextSelected: {
    color: '#FF3D00',
    fontWeight: '600',
  },
})
