import { StyleSheet } from 'react-native';
import colors from '../../assets/Colors/Index';
import { s } from 'react-native-size-matters';

const styles = StyleSheet.create({
  body: {
    fontSize: s(14),
    color: colors.accent,
    fontWeight: '400',
  },
  title: {
    fontSize: s(16),
    fontWeight: '700',
    color: colors.black,
  },
  subtitle: {
    fontSize: s(18),
    color: colors.black,
  },
  caption: {
    fontSize: s(12),
    color: colors.accent,
  },
  number: {
    fontSize: s(16),
    color: colors.primary,
    fontWeight: '500',
  },
});

export default styles;
