import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
    reducerPath: "productApi",
    baseQuery: fetchBaseQuery({ baseUrl: "/api/v1" }),
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: (params) => ({
                url: "/user/products",
                params: {
                    page: params.page,
                    keyword: params.keyword,
                    "price[gte]": params.min,
                    "price[lte]": params.max,
                    category: params.category,
                    "ratings[gte]": params.ratings
                }
            }),
            providesTags: ["Product"]
        }),
        getProductDetails: builder.query({
            query: (id) => `/user/product/${id}`,
            providesTags: ["Product"]
        }),

        createProduct: builder.mutation({
            query(body) {
                return {
                    url: "/user/add-product",
                    method: "POST",
                    body,
                }
            },
            invalidatesTags: ["Product"]
        }),
        updateProduct: builder.mutation({
            query({ id, body }) {
                return {
                    url: `/user/product/${id}`,
                    method: "PUT",
                    body,
                }
            },
            invalidatesTags: ["Product"]
        }),
        deleteProduct: builder.mutation({
            query(id) {
                return {
                    url: `/user/product/${id}`,
                    method: "DELETE",
                }
            },
            invalidatesTags: ["Product"]
        })
    })
})
export const { useGetProductsQuery, useGetProductDetailsQuery, useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation } = productApi