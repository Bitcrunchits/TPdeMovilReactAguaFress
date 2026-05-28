import { StyleSheet } from 'react-native';
import { theme } from '../../constants/theme';

// Dummy export required by expo-router (prevents it being treated as a route)
export default function Dummy() { return null; }

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  welcome: {
    fontSize: 16,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
    justifyContent: 'center',
    textAlign: 'center',
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: theme.spacing.md,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});