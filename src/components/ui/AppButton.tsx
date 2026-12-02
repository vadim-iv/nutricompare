import { colors, radius, spacing } from '@/constants/theme'
import { ActivityIndicator, Pressable, StyleSheet, Text, type PressableProps } from 'react-native'

interface Props extends PressableProps {
	title: string
	variant?: 'primary' | 'secondary'
	loading?: boolean
}

export function AppButton({
	title,
	variant = 'primary',
	loading = false,
	disabled,
	style,
	...props
}: Props) {
	const isDisabled = disabled || loading

	return (
		<Pressable
			{...props}
			disabled={isDisabled}
			style={({ pressed }) => [
				styles.button,
				variant === 'primary' ? styles.primary : styles.secondary,
				isDisabled && styles.disabled,
				pressed && !isDisabled && styles.pressed,
				typeof style === 'function' ? style({ pressed }) : style
			]}
		>
			{loading ? (
				<ActivityIndicator color={variant === 'primary' ? colors.surface : colors.primaryDark} />
			) : (
				<Text
					style={[styles.text, variant === 'primary' ? styles.primaryText : styles.secondaryText]}
				>
					{title}
				</Text>
			)}
		</Pressable>
	)
}

const styles = StyleSheet.create({
	button: {
		minHeight: 52,
		paddingHorizontal: spacing.lg,
		paddingVertical: spacing.md,
		borderRadius: radius.lg,
		alignItems: 'center',
		justifyContent: 'center'
	},
	primary: {
		backgroundColor: colors.primaryDark
	},
	secondary: {
		backgroundColor: colors.surfaceMuted
	},
	text: {
		fontSize: 15,
		fontWeight: '600'
	},
	primaryText: {
		color: colors.surface
	},
	secondaryText: {
		color: colors.primaryDark
	},
	disabled: {
		opacity: 0.45
	},
	pressed: {
		opacity: 0.8
	}
})
