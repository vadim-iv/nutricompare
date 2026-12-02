import { colors, radius, spacing } from '@/constants/theme'
import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import { Pressable, StyleSheet, TextInput, View } from 'react-native'

interface Props {
	onSubmit: (barcode: string) => void
}

export function BarcodeInput({ onSubmit }: Props) {
	const [barcode, setBarcode] = useState('')

	const isValid = /^\d{8,14}$/.test(barcode)

	function handleSubmit() {
		if (!isValid) return

		onSubmit(barcode)
	}

	return (
		<View style={styles.container}>
			<TextInput
				style={styles.input}
				value={barcode}
				onChangeText={(value) => setBarcode(value.replace(/\D/g, ''))}
				placeholder='e.g. 3017620422003'
				placeholderTextColor={colors.textSecondary}
				keyboardType='number-pad'
				keyboardAppearance='light'
				maxLength={14}
				returnKeyType='search'
				onSubmitEditing={handleSubmit}
			/>

			<View style={styles.action}>
				<Pressable
					style={[styles.action, !isValid && styles.disabled]}
					onPress={handleSubmit}
					disabled={!isValid}
					accessibilityRole='button'
					accessibilityLabel='Find product'
				>
					<Ionicons name='arrow-forward' size={21} color={colors.surface} />
				</Pressable>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		gap: spacing.sm,
		alignItems: 'center'
	},
	input: {
		flex: 1,
		minWidth: 0,
		backgroundColor: colors.surface,
		color: colors.text,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: radius.lg,
		minHeight: 52,
		paddingHorizontal: spacing.lg,
		fontSize: 15
	},
	action: {
		backgroundColor: colors.primaryDark,
		width: 52,
		height: 52,
		borderRadius: radius.lg,
		alignItems: 'center',
		justifyContent: 'center'
	},
	disabled: {
		opacity: 0.35
	}
})
