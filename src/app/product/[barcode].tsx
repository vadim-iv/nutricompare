import { AppButton } from '@/components/ui/AppButton'
import { colors, radius, spacing } from '@/constants/theme'
import { useComparison } from '@/features/comparison/context/ComparisonContext'
import { NutritionStatCard } from '@/features/products/components/NutritionStatCard'
import { useProduct } from '@/features/products/hooks/useProduct'
import { Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ProductDetailsScreen() {
	const { barcode } = useLocalSearchParams<{ barcode: string }>()

	const {
		data: product,
		isPending,
		isError,
		error,
		refetch,
		isFetching
	} = useProduct(barcode ?? '')

	const router = useRouter()
	const { products, addProduct } = useComparison()

	function handleAddToComparison() {
		if (!product) return

		if (products.some((item) => item?.barcode === product.barcode)) {
			Alert.alert('Already selected', 'This product is already in your comparison.')
			return
		}

		if (products[0] === null || products[1] === null) {
			addProduct(product)
			router.replace('/')
			return
		}

		Alert.alert('Replace a product', 'Your comparison already contains 2 products.', [
			{ text: 'Cancel', style: 'cancel' },
			{
				text: 'Replace Product A',
				onPress: () => {
					addProduct(product, 0)
					router.replace('/')
				}
			},
			{
				text: 'Replace Product B',
				onPress: () => {
					addProduct(product, 1)
					router.replace('/')
				}
			}
		])
	}

	if (!barcode || !/^\d{8,14}$/.test(barcode)) {
		return (
			<View style={styles.center}>
				<Text style={styles.errorTitle}>Invalid barcode</Text>
				<Text style={styles.description}>Please enter a valid product barcode.</Text>
			</View>
		)
	}

	if (isPending) {
		return (
			<View style={styles.center}>
				<ActivityIndicator size='large' color={colors.primaryDark} />
				<Text style={styles.description}>Finding your product...</Text>
			</View>
		)
	}

	if (isError) {
		return (
			<View style={styles.center}>
				<Ionicons name='alert-circle-outline' size={48} color={colors.error} />

				<Text style={styles.errorTitle}>
					{error.message === 'Product not found' ? 'Product not found' : 'Something went wrong'}
				</Text>

				<Text style={styles.description}>
					{error.message === 'Product not found'
						? 'This barcode is not available in Open Food Facts.'
						: error.message}
				</Text>

				<AppButton title='Try Again' onPress={() => void refetch()} loading={isFetching} />
			</View>
		)
	}

	if (!product) {
		return null
	}

	const nutrition = product.nutrition

	return (
		<SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
			<ScrollView contentContainerStyle={styles.content}>
				<View style={styles.imageContainer}>
					{product.imageUrl ? (
						<Image source={{ uri: product.imageUrl }} style={styles.image} resizeMode='contain' />
					) : (
						<Ionicons name='image-outline' size={64} color={colors.textSecondary} />
					)}
				</View>

				<View style={styles.productInfo}>
					{product.brand && <Text style={styles.brand}>{product.brand.toUpperCase()}</Text>}
					<Text style={styles.productName}>{product.name}</Text>
					{product.quantity && <Text style={styles.description}>{product.quantity}</Text>}
				</View>

				<View style={styles.sectionHeader}>
					<Text style={styles.sectionTitle}>Nutrition facts</Text>
					<View style={styles.unitBadge}>
						<Text style={styles.unitBadgeText}>Per 100 g / ml</Text>
					</View>
				</View>

				<View style={styles.stats}>
					<NutritionStatCard label='Energy' value={nutrition.calories} unit='kcal' />
					<NutritionStatCard label='Protein' value={nutrition.protein} unit='g' />
					<NutritionStatCard label='Carbohydrates' value={nutrition.carbohydrates} unit='g' />
					<NutritionStatCard label='Fat' value={nutrition.fat} unit='g' />
					<NutritionStatCard label='Sugars' value={nutrition.sugars} unit='g' />
					<NutritionStatCard label='Salt' value={nutrition.salt} unit='g' />
				</View>

				<Text style={styles.disclaimer}>
					Nutrition data is provided by Open Food Facts. Values may be incomplete or inaccurate.
				</Text>

				<AppButton title='Add to Comparison' onPress={handleAddToComparison} />
			</ScrollView>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: colors.background
	},
	center: {
		flex: 1,
		backgroundColor: colors.background,
		alignItems: 'center',
		justifyContent: 'center',
		padding: spacing.xl,
		gap: spacing.lg
	},
	content: {
		padding: spacing.xl,
		paddingBottom: 48,
		gap: spacing.xl
	},
	imageContainer: {
		height: 240,
		backgroundColor: colors.surface,
		borderRadius: radius.xl,
		alignItems: 'center',
		justifyContent: 'center',
		overflow: 'hidden',
		padding: spacing.lg
	},
	image: {
		width: '100%',
		height: '100%'
	},
	productInfo: {
		gap: spacing.sm
	},
	brand: {
		color: colors.primaryDark,
		fontSize: 12,
		fontWeight: '700',
		letterSpacing: 1
	},
	productName: {
		color: colors.text,
		fontSize: 29,
		fontWeight: '800'
	},
	description: {
		color: colors.textSecondary,
		fontSize: 14,
		textAlign: 'center',
		lineHeight: 21
	},
	sectionHeader: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between'
	},
	sectionTitle: {
		color: colors.text,
		fontSize: 18,
		fontWeight: '700'
	},
	unitBadge: {
		backgroundColor: colors.surfaceMuted,
		paddingVertical: spacing.sm,
		paddingHorizontal: spacing.md,
		borderRadius: radius.full
	},
	unitBadgeText: {
		color: colors.primaryDark,
		fontSize: 12
	},
	stats: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'space-between',
		rowGap: spacing.md
	},
	errorTitle: {
		color: colors.text,
		fontSize: 20,
		fontWeight: '700',
		textAlign: 'center'
	},
	disclaimer: {
		color: colors.textSecondary,
		fontSize: 12,
		lineHeight: 19,
		textAlign: 'center'
	}
})
