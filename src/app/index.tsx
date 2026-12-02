import { AppButton } from '@/components/ui/AppButton'
import { BarcodeInput } from '@/components/ui/BarcodeInput'
import { colors, radius, spacing } from '@/constants/theme'
import { ComparisonSlot } from '@/features/comparison/components/ComparisonSlot'
import { useComparison } from '@/features/comparison/context/ComparisonContext'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function HomeScreen() {
	const router = useRouter()

	function openProduct(barcode: string) {
		router.push({
			pathname: '/product/[barcode]',
			params: { barcode }
		})
	}

	const { products, removeProduct } = useComparison()

	const selectedCount = products.filter(Boolean).length

	const canCompare =
		products[0] !== null &&
		products[1] !== null

	return (
		<SafeAreaView style={styles.container}>
			<ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps='handled'>
				<View style={styles.header}>
					<Text style={styles.brand}>
						nutri
						<Text style={styles.brandAccent}>compare.</Text>
					</Text>

					<View style={styles.brandIcon}>
						<Ionicons name='leaf-outline' size={22} color={colors.primaryDark} />
					</View>
				</View>

				<View style={styles.intro}>
					<Text style={styles.title}>Know your food.</Text>
					<Text style={styles.subtitle}>Scan, explore and compare nutritional values.</Text>
				</View>

				<View style={styles.scanCard}>
					<View style={styles.scanHeader}>
						<View style={styles.scanIcon}>
							<Ionicons name='scan-outline' size={27} color={colors.primaryDark} />
						</View>

						<View style={styles.scanText}>
							<Text style={styles.scanTitle}>Scan a product</Text>
							<Text style={styles.scanDescription}>Find products instantly with your camera</Text>
						</View>
					</View>

					<AppButton title='Open Scanner' onPress={() => router.push('/scanner')} />
				</View>

				<View style={styles.manualSection}>
					<Text style={styles.sectionTitle}>Or enter barcode manually</Text>

					<BarcodeInput onSubmit={openProduct} />
				</View>

				<View style={styles.comparisonSection}>
					<View style={styles.sectionHeader}>
						<Text style={styles.sectionTitle}>Your comparison</Text>

						<Text style={styles.counter}>{selectedCount} of 2 products</Text>
					</View>

					<View style={styles.slots}>
						<ComparisonSlot
							label='Product A'
							product={products[0]}
							onRemove={() => removeProduct(0)}
						/>
						<ComparisonSlot
							label='Product B'
							product={products[1]}
							onRemove={() => removeProduct(1)}
						/>
					</View>

					<AppButton
						title='Compare Products'
						disabled={!canCompare}
						onPress={() => router.push('/compare')}
					/>
				</View>

				<Pressable style={styles.footer} onPress={() => openProduct('3017620422003')}>
					<Text style={styles.footerText}>Try a sample barcode</Text>
					<Ionicons name='arrow-forward' size={16} color={colors.primaryDark} />
				</Pressable>
			</ScrollView>
		</SafeAreaView>
	)
}

export const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: colors.background
	},
	content: {
		padding: spacing.xl,
		paddingBottom: 48,
		gap: 30
	},
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between'
	},
	brand: {
		color: colors.text,
		fontSize: 23,
		fontWeight: '800',
		letterSpacing: -0.8
	},
	brandAccent: {
		color: colors.primary
	},
	brandIcon: {
		width: 42,
		height: 42,
		borderRadius: radius.full,
		backgroundColor: colors.surfaceMuted,
		alignItems: 'center',
		justifyContent: 'center'
	},
	intro: {
		gap: spacing.sm,
		marginTop: spacing.sm
	},
	title: {
		color: colors.text,
		fontSize: 33,
		fontWeight: '800',
		letterSpacing: -1
	},
	subtitle: {
		color: colors.textSecondary,
		fontSize: 15,
		lineHeight: 23,
		maxWidth: 290
	},
	scanCard: {
		backgroundColor: '#E2EEDC',
		padding: spacing.lg,
		borderRadius: radius.xl,
		gap: spacing.xl
	},
	scanHeader: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: spacing.md
	},
	scanIcon: {
		width: 55,
		height: 55,
		borderRadius: radius.lg,
		backgroundColor: colors.surface,
		alignItems: 'center',
		justifyContent: 'center'
	},
	scanText: {
		flex: 1,
		gap: spacing.xs
	},
	scanTitle: {
		color: colors.text,
		fontSize: 17,
		fontWeight: '700'
	},
	scanDescription: {
		color: colors.textSecondary,
		fontSize: 13,
		lineHeight: 19
	},
	manualSection: {
		gap: spacing.md
	},
	comparisonSection: {
		gap: spacing.lg
	},
	sectionTitle: {
		color: colors.text,
		fontSize: 16,
		fontWeight: '700'
	},
	sectionHeader: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between'
	},
	counter: {
		color: colors.textSecondary,
		fontSize: 12
	},
	slots: {
		flexDirection: 'row',
		gap: spacing.md
	},
	footer: {
		alignSelf: 'center',
		flexDirection: 'row',
		alignItems: 'center',
		gap: spacing.sm,
		padding: spacing.sm
	},
	footerText: {
		color: colors.primaryDark,
		fontSize: 13,
		fontWeight: '600'
	}
})
