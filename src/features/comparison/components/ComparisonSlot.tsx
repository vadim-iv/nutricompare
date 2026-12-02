import { colors, radius, spacing } from '@/constants/theme'
import { Product } from '@/features/products/api/product.api'
import { Ionicons } from '@expo/vector-icons'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'

interface Props {
	label: string
	product: Product | null
	onRemove: () => void
}

export function ComparisonSlot({ label, product, onRemove }: Props) {
	return (
		<View style={styles.container}>
			{product ? (
				<>
					<Pressable
						onPress={onRemove}
						style={styles.removeButton}
						hitSlop={8}
						accessibilityLabel={`Remove ${product.name}`}
					>
						<Ionicons name='close' size={17} color={colors.textSecondary} />
					</Pressable>

					{product.imageUrl ? (
						<Image source={{ uri: product.imageUrl }} style={styles.image} resizeMode='contain' />
					) : (
						<Ionicons name='image-outline' size={38} color={colors.textSecondary} />
					)}

					<Text style={styles.productName} numberOfLines={2}>
						{product.name}
					</Text>
				</>
			) : (
				<>
					<View style={styles.iconContainer}>
						<Ionicons name='add' size={24} color={colors.textSecondary} />
					</View>
					<Text style={styles.emptyLabel}>{label}</Text>
				</>
			)}
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		minWidth: 0,
		minHeight: 150,
		backgroundColor: colors.surface,
		borderRadius: radius.xl,
		borderWidth: 1,
		borderStyle: 'dashed',
		borderColor: colors.border,
		alignItems: 'center',
		justifyContent: 'center',
		padding: spacing.md,
		gap: spacing.sm,
		position: 'relative'
	},
	iconContainer: {
		width: 48,
		height: 48,
		backgroundColor: colors.background,
		borderRadius: radius.lg,
		alignItems: 'center',
		justifyContent: 'center'
	},
	emptyLabel: {
		color: colors.textSecondary,
		fontSize: 13
	},
	image: {
		width: '80%',
		height: 78
	},
	productName: {
		color: colors.text,
		fontSize: 12,
		fontWeight: '600',
		textAlign: 'center',
		paddingHorizontal: spacing.sm
	},
	removeButton: {
		position: 'absolute',
		top: 5,
		right: 5,
		zIndex: 1,
		padding: spacing.xs
	}
})
