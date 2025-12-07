import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius } from '../../theme/tokens';
import { Button } from '../ui/Button';

/**
 * PLACEHOLDER SCREEN TEMPLATE
 * 
 * This is a reusable template for quickly creating placeholder screens.
 * Replace SCREEN_NAME, ICON, and DESCRIPTION with your values.
 */

interface PlaceholderScreenProps {
  title: string;
  description: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  details?: Array<{ label: string; value: string }>;
  actions?: Array<{ label: string; onPress: () => void; variant?: 'primary' | 'outline' }>;
  showComingSoon?: boolean;
}

export function PlaceholderScreen({
  title,
  description,
  icon,
  details = [],
  actions = [],
  showComingSoon = false,
}: PlaceholderScreenProps) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={28} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{title}</Text>
          <View style={styles.spacer} />
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Ionicons name={icon} size={64} color={colors.primary} />
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>

          {showComingSoon && (
            <View style={styles.comingSoonBadge}>
              <Text style={styles.comingSoonText}>Coming Soon</Text>
            </View>
          )}

          {details.length > 0 && (
            <View style={styles.details}>
              {details.map((item, i) => (
                <View key={i} style={styles.detailItem}>
                  <Text style={styles.detailLabel}>{item.label}</Text>
                  <Text style={styles.detailValue}>{item.value}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Actions */}
        {actions.length > 0 && (
          <View style={styles.actions}>
            {actions.map((action, i) => (
              <Button
                key={i}
                title={action.label}
                variant={action.variant || 'primary'}
                onPress={action.onPress}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    gap: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: typography.h2,
    fontWeight: '700',
    color: colors.text,
    flex: 1,
    textAlign: 'center',
  },
  spacer: {
    width: 48,
  },
  content: {
    flex: 1,
    gap: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: typography.h2,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  description: {
    fontSize: typography.body,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 24,
  },
  comingSoonBadge: {
    backgroundColor: 'rgba(251, 191, 36, 0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.warning,
  },
  comingSoonText: {
    fontSize: typography.small,
    fontWeight: '600',
    color: colors.warning,
  },
  details: {
    width: '100%',
    gap: spacing.md,
  },
  detailItem: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  detailLabel: {
    fontSize: typography.small,
    color: colors.muted,
  },
  detailValue: {
    fontSize: typography.body,
    fontWeight: '600',
    color: colors.text,
    marginTop: spacing.xs,
  },
  actions: {
    gap: spacing.md,
  },
});
