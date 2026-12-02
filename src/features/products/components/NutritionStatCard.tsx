import { colors, radius, spacing } from '@/constants/theme'
import { StyleSheet, Text, View } from 'react-native'

interface Props {
	label: string
	value: number | null
	unit: string
}

export function NutritionStatCard({ label, value, unit }: Props) {
	const formatted = value !== null ? value.toFixed(1).toString() : 'N/A'

	return (
		<View style={styles.container}>
			<Text style={styles.label}>{label}</Text>

			<View style={styles.valueRow}>
				<Text style={styles.value}>{formatted}</Text>

				{value !== null && <Text style={styles.unit}>{unit}</Text>}
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		width: '48%',
		backgroundColor: colors.surface,
		borderRadius: radius.lg,
		borderWidth: 1,
		borderColor: colors.border,
		padding: spacing.lg,
		gap: spacing.sm
	},
	label: {
		color: colors.textSecondary,
		fontSize: 13
	},
	valueRow: {
		flexDirection: 'row',
		alignItems: 'baseline',
		gap: spacing.xs
	},
	value: {
		color: colors.text,
		fontSize: 23,
		fontWeight: '700'
	},
	unit: {
		color: colors.textSecondary,
		fontSize: 12
	}
})
