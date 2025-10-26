import { StyleSheet } from 'react-native';
import colors from '../../assets/Colors/Index';
import { scale, s } from 'react-native-size-matters';

const styles = StyleSheet.create({
  container: {
    paddingVertical: scale(8),
    borderRadius: scale(4),
    width: s(100),
    alignItems: 'center',
  },
  textButton: {
    color: colors.white,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.accent,
  },
});

export default styles;
