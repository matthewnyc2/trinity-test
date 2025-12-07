import { StyleSheet } from 'react-native';
import { maxwellColors, maxwellSpacing, maxwellRadius, maxwellTypography } from '../../../theme/maxwell';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: maxwellColors.cardBackground,
    borderRadius: maxwellRadius.lg,
    borderWidth: 1,
    borderColor: maxwellColors.border,
    marginBottom: maxwellSpacing.md,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: maxwellSpacing.lg,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 217, 163, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: maxwellSpacing.md,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: maxwellTypography.h3,
    fontWeight: '600',
    color: maxwellColors.textPrimary,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: maxwellTypography.caption,
    color: maxwellColors.textSecondary,
  },
  previewContainer: {
    paddingHorizontal: maxwellSpacing.lg,
    paddingBottom: maxwellSpacing.lg,
  },
  divider: {
    height: 1,
    backgroundColor: maxwellColors.border,
    marginBottom: maxwellSpacing.md,
  },
  preview: {
    fontSize: maxwellTypography.bodySmall,
    color: maxwellColors.textSecondary,
    lineHeight: 20,
  },
  contentContainer: {
    paddingHorizontal: maxwellSpacing.lg,
    paddingBottom: maxwellSpacing.lg,
  },
  content: {
    // Content styles handled by children
  },
});
