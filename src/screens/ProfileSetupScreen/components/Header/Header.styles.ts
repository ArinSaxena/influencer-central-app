import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
      header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 2,
    paddingVertical: 12,
    gap: 6,
    backgroundColor: '#fff',
  },
  backArrowContainer: {
    height: 24,
    width: 24,
  },
  salesAnalytics: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#000',
  },
  threeDotsIcon: {
    height: 22,
    width: 22,
  },
})