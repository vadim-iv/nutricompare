import { productResponseSchema } from '../schemas/product.schema'

const BASE_URL = 'https://world.openfoodfacts.org/api/v2'

export type Product = {
	barcode: string
	name: string
	brand: string | null
	quantity: string | null
	imageUrl: string | null
	nutrition: {
		calories: number | null
		protein: number | null
		carbohydrates: number | null
		fat: number | null
		sugars: number | null
		salt: number | null
	}
}

class ProductApi {
	async getByBarcode(barcode: string): Promise<Product> {
		if (!/^\d{8,14}$/.test(barcode)) {
			throw new Error('Invalid barcode')
		}

		const fields = [
			'code',
			'product_name',
			'brands',
			'quantity',
			'image_front_url',
			'image_url',
			'nutriments'
		].join(',')

		const url = `${BASE_URL}/product/${barcode}.json` + `?fields=${fields}`

		const response = await fetch(url, {
			headers: {
				Accept: 'application/json',
				'User-Agent': 'NutriCompare/1.0 (https://github.com/vadim-iv)'
			}
		})

		if (!response.ok) {
			throw new Error(`Failed to fetch product data: ${response.statusText}`)
		}

		const json: unknown = await response.json()
		const parsed = productResponseSchema.safeParse(json)

		if (!parsed.success) {
			throw new Error(`Invalid product data received`)
		}

		const { status, product } = parsed.data

		if (status !== 1 || !product) {
			throw new Error(`Product not found`)
		}

		const nutrients = product.nutriments

		return {
			barcode: product.code || barcode,
			name: product.product_name || 'Unknown Product',
			brand: product.brands || null,
			quantity: product.quantity || null,
			imageUrl: product.image_front_url || product.image_url || null,

			nutrition: {
				calories: nutrients?.['energy-kcal_100g'] ?? null,
				protein: nutrients?.proteins_100g ?? null,
				carbohydrates: nutrients?.carbohydrates_100g ?? null,
				fat: nutrients?.fat_100g ?? null,
				sugars: nutrients?.sugars_100g ?? null,
				salt: nutrients?.salt_100g ?? null
			}
		}
	}
}

export const productApi = new ProductApi()
