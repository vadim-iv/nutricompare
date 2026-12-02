import { useQuery } from '@tanstack/react-query'
import { productApi } from '../api/product.api'

export function useProduct(barcode: string) {
	return useQuery({
		queryKey: ['product', barcode],
		queryFn: () => productApi.getByBarcode(barcode),
		enabled: /^\d{8,14}$/.test(barcode)
	})
}
