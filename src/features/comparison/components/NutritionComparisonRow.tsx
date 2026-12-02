import { colors, radius, spacing } from '@/constants/theme'
import { StyleSheet, Text, View } from 'react-native'

interface Props {
	label: string
	valueA: number | null
	valueB: number | null
	unit: string
}

function formatValue(value: number | null, unit: string) {
	if (value === null) return 'N/A'

	return `${Number(value.toFixed(1))} ${unit}`
}

export function NutritionComparisonRow({ label, valueA, valueB, unit }: Props) {
	const difference = valueA !== null && valueB !== null ? Math.abs(valueA - valueB) : null

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Text style={styles.label}>{label}</Text>

				{difference !== null && (
					<Text style={styles.difference}>Difference: {formatValue(difference, unit)}</Text>
				)}
			</View>

			<View style={styles.values}>
				<Text style={styles.valueA}>{formatValue(valueA, unit)}</Text>
				<Text style={styles.valueB}>{formatValue(valueB, unit)}</Text>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: colors.surface,
		borderRadius: radius.lg,
		borderWidth: 1,
		borderColor: colors.border,
		padding: spacing.lg,
		gap: spacing.md
	},
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		gap: spacing.sm
	},
	label: {
		color: colors.textSecondary,
		fontSize: 13
	},
	difference: {
		color: colors.textSecondary,
		fontSize: 11
	},
	values: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		gap: spacing.sm
	},
	valueA: {
		color: colors.primaryDark,
		fontSize: 16,
		fontWeight: '700'
	},
	valueB: {
		color: '#93612A',
		fontSize: 16,
		fontWeight: '700'
	}
})
