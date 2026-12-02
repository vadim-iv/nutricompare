import { colors } from '@/constants/theme'
import { ComparisonProvider } from '@/features/comparison/context/ComparisonContext'
import { queryClient } from '@/lib/query-client'
import { QueryClientProvider } from '@tanstack/react-query'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

export default function RootLayout() {
	return (
		<QueryClientProvider client={queryClient}>
			<ComparisonProvider>
				<StatusBar style='dark' />

				<Stack
					screenOptions={{
						headerStyle: {
							backgroundColor: colors.background
						},
						headerTintColor: colors.text,
						headerShadowVisible: false,
						contentStyle: {
							backgroundColor: colors.background
						}
					}}
				>
					<Stack.Screen
						name='index'
						options={{
							headerShown: false
						}}
					/>

					<Stack.Screen
						name='product/[barcode]'
						options={{
							title: 'Product Details',
							headerBackButtonDisplayMode: 'minimal'
						}}
					/>

					<Stack.Screen
						name='scanner'
						options={{
							headerShown: false,
							presentation: 'modal'
						}}
					/>

					<Stack.Screen
						name='compare'
						options={{
							title: 'Comparison',
							headerBackButtonDisplayMode: 'minimal'
						}}
					/>
				</Stack>
			</ComparisonProvider>
		</QueryClientProvider>
	)
}
