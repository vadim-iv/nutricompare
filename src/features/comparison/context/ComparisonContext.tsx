import { Product } from '@/features/products/api/product.api'
import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react'

interface ComparisonContextValue {
	products: [Product | null, Product | null]
	addProduct: (product: Product, slot?: 0 | 1) => void
	removeProduct: (slot: 0 | 1) => void
	clear: () => void
}

const ComparisonContext = createContext<ComparisonContextValue | null>(null)

export function ComparisonProvider({ children }: PropsWithChildren) {
	const [products, setProducts] = useState<[Product | null, Product | null]>([null, null])

	function addProduct(product: Product, slot?: 0 | 1) {
		setProducts((current) => {
			const existing = current.findIndex((item) => item?.barcode === product.barcode)

			if (existing !== -1) return current

			const target = slot ?? (current[0] === null ? 0 : current[1] === null ? 1 : 0)

			const next: [Product | null, Product | null] = [...current]
			next[target] = product

			return next
		})
	}

	function removeProduct(slot: 0 | 1) {
		setProducts((current) => {
			const next: [Product | null, Product | null] = [...current]
			next[slot] = null
			return next
		})
	}

	function clear() {
		setProducts([null, null])
	}

	const value = useMemo(
		() => ({
			products,
			addProduct,
			removeProduct,
			clear
		}),
		[products]
	)

	return <ComparisonContext.Provider value={value}>{children}</ComparisonContext.Provider>
}

export function useComparison() {
	const context = useContext(ComparisonContext)

	if (!context) {
		throw new Error('useComparison must be used within a ComparisonProvider')
	}

	return context
}
