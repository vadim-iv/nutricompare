import { xid, z } from 'zod'

const optionalNumber = z.number().nullish()

export const productResponseSchema = z.object({
	status: z.number(),
	product: z
		.object({
			code: z.string().nullish(),
			product_name: z.string().nullish(),
			brands: z.string().nullish(),
			quantity: z.string().nullish(),
			image_front_url: z.string().nullish(),
			image_url: z.string().nullish(),
			product_quantity_unit: z.string().nullish(),

			nutriments: z
				.object({
					'energy-kcal_100g': optionalNumber,
					proteins_100g: optionalNumber,
					carbohydrates_100g: optionalNumber,
					fat_100g: optionalNumber,
					sugars_100g: optionalNumber,
					salt_100g: optionalNumber
				})
				.nullish()
		})
		.nullish()
})

export type ProductResponse = z.infer<typeof productResponseSchema>
