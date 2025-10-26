import { StyleSheet } from 'react-native';
import { s } from 'react-native-size-matters';
import colors from '../../../assets/Colors/Index';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    marginHorizontal: s(20),
    gap: s(10),
  },
  inputField: {
    paddingHorizontal: s(8),
    paddingVertical: s(12),
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: s(4),
    color: colors.black,
  },
  containerInput: {
    gap: s(8),
  },
  containerButton: {
    gap: s(4),
    flexDirection: 'row',
  },
});

export default styles;
