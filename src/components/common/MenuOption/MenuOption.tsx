import React, { useEffect, useRef, useState } from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  Modal,
  Dimensions,
  TouchableWithoutFeedback,
  Platform,
  Animated,
} from 'react-native';
import { MenuOptionProps } from './MenuOption.types';
import { menuOptionStyles as styles } from './MenuOption.styles';
import { horizontalScale, verticalScale } from '../../../utils/scaling';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const MenuOption: React.FC<MenuOptionProps> = ({
  visible,
  onClose,
  options,
  anchorPosition,
  containerStyle,
  optionStyle,
  textStyle,
}) => {
  const menuRef = useRef<View>(null);
  const [activeOptionIndex, setActiveOptionIndex] = useState<number | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    if (visible) {
      setActiveOptionIndex(null);

      if (Platform.OS === 'ios') {
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start();
      }
    } else {
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.95);
    }
  }, [visible, fadeAnim, scaleAnim]);

  const handleOptionPress = (onPress: () => void) => {
    onPress();
    onClose();
  };

  const handleOverlayPress = () => {
    onClose();
  };

  const handleOptionPressIn = (index: number) => {
    if (Platform.OS === 'ios') {
      setActiveOptionIndex(index);
    }
  };

  const handleOptionPressOut = () => {
    if (Platform.OS === 'ios') {
      setActiveOptionIndex(null);
    }
  };

  if (!visible) return null;

  const getMenuPosition = () => {
    if (!anchorPosition) {
      // Default position (top-right corner)
      return {
        top: verticalScale(100),
        right: horizontalScale(20),
      };
    }

    const { x, y } = anchorPosition;
    let top = y;
    let left = x;

    // Calculate estimated menu height (3 options + padding)
    const estimatedMenuHeight = verticalScale(180); // Increased from 200 to account for better spacing

    // Ensure menu doesn't go off-screen at the bottom
    if (y + estimatedMenuHeight > screenHeight - verticalScale(100)) {
      top = y - estimatedMenuHeight;
    }

    // Ensure menu doesn't go off-screen at the top
    if (top < verticalScale(100)) {
      top = verticalScale(100);
    }

    // Ensure menu doesn't go off-screen on the right
    if (x + horizontalScale(180) > screenWidth - horizontalScale(20)) {
      left = x - horizontalScale(180);
    }

    // Ensure menu doesn't go off-screen on the left
    if (left < horizontalScale(20)) {
      left = horizontalScale(20);
    }

    return { top, left };
  };

  const position = getMenuPosition();

  const MenuContent = (
    <View ref={menuRef} style={[styles.container, containerStyle, position]}>
      {options.map((option, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.option,
            optionStyle,
            index === options.length - 1 && styles.lastOption,
            Platform.OS === 'ios' && activeOptionIndex === index && styles.optionActive,
          ]}
          onPress={() => handleOptionPress(option.onPress)}
          onPressIn={() => handleOptionPressIn(index)}
          onPressOut={handleOptionPressOut}
          activeOpacity={Platform.OS === 'ios' ? 1 : 0.7}
        >
          <View style={styles.optionContent}>
            {option.icon && <View style={styles.iconContainer}>{option.icon}</View>}
            <Text style={[styles.optionText, textStyle]}>{option.optionName}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
      presentationStyle="overFullScreen"
      statusBarTranslucent={true}
      hardwareAccelerated={true}
    >
      <TouchableWithoutFeedback onPress={handleOverlayPress}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            {Platform.OS === 'ios' ? (
              <Animated.View
                style={{
                  opacity: fadeAnim,
                  transform: [{ scale: scaleAnim }],
                  // Ensure the animated container doesn't clip content
                  overflow: 'visible',
                }}
              >
                {MenuContent}
              </Animated.View>
            ) : (
              MenuContent
            )}
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default MenuOption;
