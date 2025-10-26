import { StyleSheet } from 'react-native';
import { s } from 'react-native-size-matters';
import colors from '../../assets/Colors/Index';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    gap: s(10),
    paddingHorizontal: s(12),
  },
  cardEmployee: {
    padding: s(20),
    borderRadius: s(8),
    backgroundColor: colors.white,
    gap: s(2),
    elevation: s(1),
  },
  containerList: {
    gap: s(8),
  },
  containerEmployee: {
    gap: s(12),
    flex: 1,
  },
  containerAction: {
    flexDirection: 'row',
    gap: s(4),
  },
});

export default styles;
