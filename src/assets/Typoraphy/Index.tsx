import { Text, ViewStyle } from 'react-native';
import React from 'react';
import styles from './Styles';

interface typographyProp {
  children: string | number;
  style: keyof typeof styles;
}

const Typography: React.FC<typographyProp> = ({ children, style = 'body' }) => {
  return <Text style={styles[style] as ViewStyle}>{[children]}</Text>;
};

export default Typography;
