import { radius, scannerColors, spacing } from '@/constants/theme'
import { Ionicons } from '@expo/vector-icons'
import { BarcodeScanningResult, CameraView, useCameraPermissions } from 'expo-camera'
import { useRouter } from 'expo-router'
import { useRef, useState } from 'react'
import { ActivityIndicator, Linking, Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ScannerScreen() {
	const router = useRouter()
	const [permission, requestPermission] = useCameraPermissions()
	const [scanned, setScanned] = useState(false)
	const [message, setMessage] = useState<string | null>(null)

	const scanLock = useRef(false)

	function handleBarcodeScanned(result: BarcodeScanningResult) {
		if (scanLock.current) return

		const barcode = result.data.trim()

		if (!/^\d{8,14}$/.test(barcode)) {
			setMessage('Unsupported barcode. Try another product.')
			return
		}

		scanLock.current = true
		setScanned(true)
		setMessage(null)

		router.replace({
			pathname: '/product/[barcode]',
			params: { barcode }
		})
	}

	function closeScanner() {
		router.back()
	}

	if (!permission) {
		return (
			<View style={styles.center}>
				<ActivityIndicator color={scannerColors.primary} />
			</View>
		)
	}

	if (!permission.granted) {
		return (
			<SafeAreaView style={styles.container}>
				<View style={styles.permission}>
					<Ionicons name='camera' size={58} color={scannerColors.primary} />
					<Text style={styles.title}>Camera access required</Text>
					<Text style={styles.description}>
						NutriCompare needs camera access to scan product barcodes.
					</Text>

					<Pressable
						style={styles.primaryButton}
						onPress={() => {
							if (permission.canAskAgain) {
								void requestPermission()
							} else {
								void Linking.openSettings()
							}
						}}
					>
						<Text style={styles.primaryButtonText}>
							{permission.canAskAgain ? 'Allow Camera' : 'Open Settings'}
						</Text>
					</Pressable>

					<Pressable onPress={closeScanner}>
						<Text style={styles.secondaryButtonText}>Go Back</Text>
					</Pressable>
				</View>
			</SafeAreaView>
		)
	}

	return (
		<View style={styles.container}>
			{!scanned && (
				<CameraView
					style={StyleSheet.absoluteFill}
					facing='back'
					barcodeScannerSettings={{
						barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e']
					}}
					onBarcodeScanned={handleBarcodeScanned}
				/>
			)}

			<SafeAreaView style={styles.overlay}>
				<View style={styles.header}>
					<Text style={styles.title}>Scan barcode</Text>

					<Pressable
						style={styles.closeButton}
						onPress={closeScanner}
						hitSlop={10}
						accessibilityLabel='Close scanner'
					>
						<Ionicons name='close' color={scannerColors.text} size={24} />
					</Pressable>
				</View>

				<View style={styles.scanArea}>
					<View style={styles.scanFrame}>
						<View style={[styles.corner, styles.topLeft]} />
						<View style={[styles.corner, styles.topRight]} />
						<View style={[styles.corner, styles.bottomLeft]} />
						<View style={[styles.corner, styles.bottomRight]} />

						<View style={styles.scanLine} />
					</View>
				</View>

				<View style={styles.footer}>
					<Text style={styles.instruction}>Position the barcode inside the frame</Text>
					<Text style={styles.description}>Scanning will happen automatically.</Text>

					{message && <Text style={styles.warning}>{message}</Text>}

					<Pressable style={styles.manualButton} onPress={() => router.back()}>
						<Ionicons name='keypad-outline' size={19} color={scannerColors.text} />

						<Text style={styles.manualButtonText}>Enter code manually</Text>
					</Pressable>
				</View>
			</SafeAreaView>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: scannerColors.background
	},
	center: {
		flex: 1,
		backgroundColor: scannerColors.background,
		justifyContent: 'center',
		alignItems: 'center'
	},
	overlay: {
		flex: 1,
		justifyContent: 'space-between'
	},
	header: {
		paddingHorizontal: spacing.xl,
		paddingTop: spacing.md,
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center'
	},
	title: {
		color: scannerColors.text,
		fontSize: 23,
		fontWeight: '700'
	},
	closeButton: {
		width: 44,
		height: 44,
		borderRadius: radius.full,
		backgroundColor: 'rgba(0,0,0,0.5)',
		justifyContent: 'center',
		alignItems: 'center'
	},
	scanArea: {
		flex: 1,
		justifyContent: 'center',
		paddingHorizontal: spacing.xl
	},
	scanFrame: {
		height: 180,
		width: '100%',
		position: 'relative',
		justifyContent: 'center'
	},
	corner: {
		position: 'absolute',
		width: 38,
		height: 38,
		borderColor: scannerColors.primary,
		borderWidth: 4
	},
	topLeft: {
		top: 0,
		left: 0,
		borderRightWidth: 0,
		borderBottomWidth: 0,
		borderTopLeftRadius: 12
	},
	topRight: {
		top: 0,
		right: 0,
		borderLeftWidth: 0,
		borderBottomWidth: 0,
		borderTopRightRadius: 12
	},
	bottomLeft: {
		bottom: 0,
		left: 0,
		borderRightWidth: 0,
		borderTopWidth: 0,
		borderBottomLeftRadius: 12
	},
	bottomRight: {
		bottom: 0,
		right: 0,
		borderLeftWidth: 0,
		borderTopWidth: 0,
		borderBottomRightRadius: 12
	},
	scanLine: {
		height: 2,
		backgroundColor: scannerColors.primary,
		opacity: 0.8,
		marginHorizontal: 10
	},
	footer: {
		paddingHorizontal: spacing.xl,
		paddingBottom: spacing.xxl,
		gap: spacing.md,
		alignItems: 'center'
	},
	instruction: {
		color: scannerColors.text,
		fontSize: 17,
		fontWeight: '700',
		textAlign: 'center'
	},
	description: {
		color: scannerColors.secondary,
		fontSize: 14,
		textAlign: 'center',
		lineHeight: 21
	},
	warning: {
		color: '#FFD18D',
		textAlign: 'center',
		fontSize: 13
	},
	manualButton: {
		marginTop: spacing.lg,
		width: '100%',
		backgroundColor: scannerColors.surface,
		minHeight: 54,
		borderRadius: radius.lg,
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		gap: spacing.sm
	},
	manualButtonText: {
		color: scannerColors.text,
		fontSize: 15,
		fontWeight: '600'
	},
	permission: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		padding: spacing.xl,
		gap: spacing.xl
	},
	primaryButton: {
		backgroundColor: scannerColors.primary,
		paddingHorizontal: spacing.xxl,
		paddingVertical: spacing.lg,
		borderRadius: radius.lg
	},
	primaryButtonText: {
		color: scannerColors.background,
		fontWeight: '700'
	},
	secondaryButtonText: {
		color: scannerColors.secondary,
		fontWeight: '600'
	}
})
