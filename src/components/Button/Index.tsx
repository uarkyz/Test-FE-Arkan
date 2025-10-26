import React from 'react';
import { Text, TouchableOpacity, ViewStyle } from 'react-native';
import styles from './Style';

interface ButtonProps {
  text: string;
  onPress?: () => void;
  disabled?: boolean;
  style: keyof typeof styles;
}

const Button: React.FC<ButtonProps> = ({ text, onPress, disabled, style }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[styles.container, styles[style] as ViewStyle]}
    >
      <Text style={styles.textButton}>{text}</Text>
    </TouchableOpacity>
  );
};

export default Button;
