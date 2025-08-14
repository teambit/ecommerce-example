import { useQuery, useMutation, gql } from '@apollo/client';
import { ProductCategory } from '@shop-online/products.entities.product-category';

// GraphQL Queries and Mutations
const LIST_PRODUCT_CATEGORIES = gql`
  query ListProductCategories($options: ListProductCategoriesOptions) {
    listProductCategories(options: $options) {
      id
      name
      description
    }
  }
`;

const GET_PRODUCT_CATEGORY = gql`
  query GetProductCategory($options: GetProductCategoryOptions!) {
    getProductCategory(options: $options) {
      id
      name
      description
    }
  }
`;

const CREATE_PRODUCT_CATEGORY = gql`
  mutation CreateProductCategory($options: CreateProductCategoryOptions!) {
    createProductCategory(options: $options) {
      id
      name
      description
    }
  }
`;

const UPDATE_PRODUCT_CATEGORY = gql`
  mutation UpdateProductCategory($options: UpdateProductCategoryOptions!) {
    updateProductCategory(options: $options) {
      id
      name
      description
    }
  }
`;

const DELETE_PRODUCT_CATEGORY = gql`
  mutation DeleteProductCategory($options: DeleteProductCategoryOptions!) {
    deleteProductCategory(options: $options) {
      id
      name
      description
    }
  }
`;

/**
 * Hook options for product category queries
 */
export type ProductCategoryQueryOptions = {
  /**
   * Mock data for testing purposes
   */
  mockData?: ProductCategory | ProductCategory[];
};

/**
 * Options for listing product categories
 */
export type ListProductCategoriesOptions = {
  /**
   * Maximum number of categories to return
   */
  limit?: number;
  /**
   * Number of categories to skip
   */
  offset?: number;
  /**
   * Field to sort by
   */
  sortBy?: string;
  /**
   * Sort direction ('asc' or 'desc')
   */
  sortDirection?: string;
  /**
   * Filter string to apply
   */
  filter?: string;
};

/**
 * Options for creating a product category
 */
export type CreateProductCategoryOptions = {
  /**
   * Name of the category
   */
  name: string;
  /**
   * Description of the category
   */
  description?: string;
};

/**
 * Options for updating a product category
 */
export type UpdateProductCategoryOptions = {
  /**
   * ID of the category to update
   */
  id: string;
  /**
   * New name for the category
   */
  name?: string;
  /**
   * New description for the category
   */
  description?: string;
};

/**
 * Options for deleting a product category
 */
export type DeleteProductCategoryOptions = {
  /**
   * ID of the category to delete
   */
  id: string;
};

/**
 * Options for retrieving a single product category
 */
export type GetProductCategoryOptions = {
  /**
   * ID of the category to retrieve
   */
  id: string;
};

/**
 * Hook for fetching a list of product categories
 * @param listOptions - Options for filtering, sorting and paginating product categories
 * @param queryOptions - Additional options for the query, including mock data
 * @returns Query result object with data, loading state, and error
 */
export function useProductCategories(
  listOptions?: ListProductCategoriesOptions,
  queryOptions?: ProductCategoryQueryOptions
): any {
  const result = useQuery(LIST_PRODUCT_CATEGORIES, {
    variables: { options: listOptions },
    skip: !!queryOptions?.mockData,
  });

  if (queryOptions?.mockData) {
    const categories = Array.isArray(queryOptions.mockData)
      ? queryOptions.mockData
      : [queryOptions.mockData];
    
    return {
      data: { listProductCategories: categories.map(cat => cat.toObject()) },
      loading: false,
      error: undefined,
      refetch: () => Promise.resolve({ data: { listProductCategories: categories.map(cat => cat.toObject()) } }),
    };
  }

  return {
    ...result,
    data: result.data ? {
      listProductCategories: result.data.listProductCategories.map(
        (category: any) => ProductCategory.from(category)
      )
    } : undefined
  };
}

/**
 * Hook for fetching a single product category by ID
 * @param id - ID of the product category to fetch
 * @param queryOptions - Additional options for the query, including mock data
 * @returns Query result object with data, loading state, and error
 */
export function useProductCategory(
  id: string,
  queryOptions?: ProductCategoryQueryOptions
): any {
  const result = useQuery(GET_PRODUCT_CATEGORY, {
    variables: { options: { id } },
    skip: !id || !!queryOptions?.mockData,
  });

  if (queryOptions?.mockData && !Array.isArray(queryOptions.mockData)) {
    return {
      data: { getProductCategory: queryOptions.mockData.toObject() },
      loading: false,
      error: undefined,
      refetch: () => Promise.resolve({ data: { getProductCategory: (queryOptions as any).mockData.toObject() } }),
    };
  }

  return {
    ...result,
    data: result.data ? {
      getProductCategory: ProductCategory.from(result.data.getProductCategory)
    } : undefined
  };
}

/**
 * Hook for creating a new product category
 * @returns Mutation function and result object with data, loading state, and error
 */
export function useCreateProductCategory() {
  const [createMutation, mutationResult] = useMutation(CREATE_PRODUCT_CATEGORY);

  const createCategory = async (options: CreateProductCategoryOptions) => {
    const result = await createMutation({
      variables: { options }
    });
    
    return ProductCategory.from(result.data.createProductCategory);
  };

  return {
    createCategory,
    data: mutationResult.data ? ProductCategory.from(mutationResult.data.createProductCategory) : undefined,
    loading: mutationResult.loading,
    error: mutationResult.error
  };
}

/**
 * Hook for updating an existing product category
 * @returns Mutation function and result object with data, loading state, and error
 */
export function useUpdateProductCategory() {
  const [updateMutation, mutationResult] = useMutation(UPDATE_PRODUCT_CATEGORY);

  const updateCategory = async (options: UpdateProductCategoryOptions) => {
    const result = await updateMutation({
      variables: { options }
    });
    
    return ProductCategory.from(result.data.updateProductCategory);
  };

  return {
    updateCategory,
    data: mutationResult.data ? ProductCategory.from(mutationResult.data.updateProductCategory) : undefined,
    loading: mutationResult.loading,
    error: mutationResult.error
  };
}

/**
 * Hook for deleting a product category
 * @returns Mutation function and result object with data, loading state, and error
 */
export function useDeleteProductCategory() {
  const [deleteMutation, mutationResult] = useMutation(DELETE_PRODUCT_CATEGORY);

  const deleteCategory = async (id: string) => {
    const result = await deleteMutation({
      variables: { options: { id } }
    });
    
    return ProductCategory.from(result.data.deleteProductCategory);
  };

  return {
    deleteCategory,
    data: mutationResult.data ? ProductCategory.from(mutationResult.data.deleteProductCategory) : undefined,
    loading: mutationResult.loading,
    error: mutationResult.error
  };
}