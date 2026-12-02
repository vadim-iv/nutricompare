import { colors, radius, spacing } from '@/constants/theme'
import { NutritionComparisonRow } from '@/features/comparison/components/NutritionComparisonRow'
import { useComparison } from '@/features/comparison/context/ComparisonContext'
import { Ionicons } from '@expo/vector-icons'
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function CompareScreen() {
	const { products } = useComparison()

	const [productA, productB] = products

	if (!productA || !productB) {
		return (
			<View style={styles.empty}>
				<Text style={styles.emptyTitle}>Comparison unavailable</Text>
				<Text style={styles.description}>
					Select two products with the same known nutrition unit to compare them.
				</Text>
			</View>
		)
	}

	const rows = [
		{
			label: 'Energy',
			valueA: productA.nutrition.calories,
			valueB: productB.nutrition.calories,
			unit: 'kcal'
		},
		{
			label: 'Protein',
			valueA: productA.nutrition.protein,
			valueB: productB.nutrition.protein,
			unit: 'g'
		},
		{
			label: 'Carbohydrates',
			valueA: productA.nutrition.carbohydrates,
			valueB: productB.nutrition.carbohydrates,
			unit: 'g'
		},
		{
			label: 'Sugars',
			valueA: productA.nutrition.sugars,
			valueB: productB.nutrition.sugars,
			unit: 'g'
		},
		{ label: 'Fat', valueA: productA.nutrition.fat, valueB: productB.nutrition.fat, unit: 'g' },
		{ label: 'Salt', valueA: productA.nutrition.salt, valueB: productB.nutrition.salt, unit: 'g' }
	]

	return (
		<SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
			<ScrollView contentContainerStyle={styles.content}>
				<Text style={styles.title}>Compare products</Text>
				<Text style={styles.description}>Explore the nutritional differences.</Text>

				<View style={styles.productRow}>
					{[productA, productB].map((product, index) => (
						<View key={product.barcode} style={styles.productCard}>
							<View style={styles.productImageContainer}>
								{product.imageUrl ? (
									<Image
										source={{ uri: product.imageUrl }}
										style={styles.productImage}
										resizeMode='contain'
									/>
								) : (
									<Ionicons name='image-outline' size={45} color={colors.textSecondary} />
								)}
							</View>

							<View style={styles.productNameContainer}>
								<Text style={styles.productName} numberOfLines={2}>
									{product.name}
								</Text>
							</View>

							<View style={[styles.productBadge, index === 0 ? styles.badgeA : styles.badgeB]}>
								<Text
									style={[styles.badgeText, index === 0 ? styles.badgeTextA : styles.badgeTextB]}
								>
									PRODUCT {index === 0 ? 'A' : 'B'}
								</Text>
							</View>
						</View>
					))}
				</View>

				<View style={styles.sectionHeader}>
					<Text style={styles.sectionTitle}>Nutrition breakdown</Text>

					<Text style={styles.unit}>Per 100 g / 100 ml*</Text>
				</View>

				{rows.map((row) => (
					<NutritionComparisonRow
						key={row.label}
						label={row.label}
						valueA={row.valueA}
						valueB={row.valueB}
						unit={row.unit}
					/>
				))}

				<View style={styles.disclaimer}>
					<Text style={styles.disclaimerText}>
						Nutritional values are sourced from Open Food Facts.
					</Text>
					<Text style={styles.disclaimerText}>
						* Values are normalized per 100 g for most foods or per 100 ml for liquids. Direct
						comparisons between different measurement bases may be misleading.
					</Text>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: colors.background
	},
	content: {
		padding: spacing.xl,
		paddingBottom: 48,
		gap: spacing.md
	},
	title: {
		color: colors.text,
		fontSize: 28,
		fontWeight: '800'
	},
	description: {
		color: colors.textSecondary,
		fontSize: 14,
		lineHeight: 21
	},
	productRow: {
		flexDirection: 'row',
		gap: spacing.md,
		marginVertical: spacing.lg
	},
	productCard: {
		flex: 1,
		minWidth: 0,
		backgroundColor: colors.surface,
		borderRadius: radius.xl,
		padding: spacing.md,
		alignItems: 'center',
		gap: spacing.sm
	},
	productImageContainer: {
		width: '100%',
		height: 120,
		alignItems: 'center',
		justifyContent: 'center'
	},

	productNameContainer: {
		width: '100%',
		minHeight: 44,
		alignItems: 'center',
		justifyContent: 'center'
	},
	productImage: {
		width: '100%',
		height: '100%'
	},
	productName: {
		color: colors.text,
		fontSize: 13,
		fontWeight: '700',
		textAlign: 'center'
	},
	productBadge: {
		paddingVertical: spacing.xs,
		paddingHorizontal: spacing.md,
		borderRadius: radius.sm
	},
	badgeA: {
		backgroundColor: '#DCEEDD'
	},
	badgeB: {
		backgroundColor: '#FFF0DB'
	},
	badgeText: {
		fontSize: 10,
		fontWeight: '700'
	},
	badgeTextA: {
		color: colors.primaryDark
	},
	badgeTextB: {
		color: '#93612A'
	},
	sectionHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: spacing.sm
	},
	sectionTitle: {
		color: colors.text,
		fontSize: 17,
		fontWeight: '700'
	},
	unit: {
		color: colors.textSecondary,
		fontSize: 12
	},
	disclaimer: {
		marginTop: spacing.md,
		backgroundColor: colors.surfaceMuted,
		borderRadius: radius.lg,
		padding: spacing.lg
	},
	disclaimerText: {
		color: colors.textSecondary,
		fontSize: 12,
		lineHeight: 19,
		textAlign: 'left'
	},
	empty: {
		flex: 1,
		backgroundColor: colors.background,
		padding: spacing.xl,
		justifyContent: 'center',
		alignItems: 'center',
		gap: spacing.md
	},
	emptyTitle: {
		color: colors.text,
		fontSize: 21,
		fontWeight: '700',
		textAlign: 'center'
	}
})
