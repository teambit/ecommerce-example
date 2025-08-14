import { useQuery, useMutation, gql } from '@apollo/client';
import { Product } from '@shop-online/products.entities.product';

// GraphQL Queries
const LIST_PRODUCTS_QUERY = gql`
  query ListProducts($options: ListProductsOptions) {
    listProducts(options: $options) {
      id
      name
      description
      price
      categoryId
    }
  }
`;

const GET_PRODUCT_QUERY = gql`
  query GetProduct($options: GetProductOptions!) {
    getProduct(options: $options) {
      id
      name
      description
      price
      categoryId
    }
  }
`;

// GraphQL Mutations
const CREATE_PRODUCT_MUTATION = gql`
  mutation CreateProduct($options: CreateProductOptions!) {
    createProduct(options: $options) {
      id
      name
      description
      price
      categoryId
    }
  }
`;

const UPDATE_PRODUCT_MUTATION = gql`
  mutation UpdateProduct($options: UpdateProductOptions!) {
    updateProduct(options: $options) {
      id
      name
      description
      price
      categoryId
    }
  }
`;

const DELETE_PRODUCT_MUTATION = gql`
  mutation DeleteProduct($options: DeleteProductOptions!) {
    deleteProduct(options: $options) {
      id
      name
      description
      price
      categoryId
    }
  }
`;

/**
 * Options for listing products
 */
export type ListProductsOptions = {
  /** Maximum number of products to return */
  limit?: number;
  /** Number of products to skip */
  offset?: number;
  /** Field to sort by */
  sortBy?: string;
  /** Sort direction (asc or desc) */
  sortDirection?: string;
  /** Filter string for searching products */
  filter?: string;
  /** Optional mock data for testing */
  mockData?: Product[];
};

/**
 * Options for getting a single product
 */
export type GetProductOptions = {
  /** ID of the product to retrieve */
  id: string;
  /** Optional mock data for testing */
  mockData?: Product;
};

/**
 * Options for creating a product
 */
export type CreateProductOptions = {
  /** Name of the product */
  name: string;
  /** Description of the product */
  description?: string;
  /** Price of the product */
  price: number;
  /** ID of the category the product belongs to */
  categoryId: string;
};

/**
 * Options for updating a product
 */
export type UpdateProductOptions = {
  /** ID of the product to update */
  id: string;
  /** Updated name of the product */
  name?: string;
  /** Updated description of the product */
  description?: string;
  /** Updated price of the product */
  price?: number;
  /** Updated category ID of the product */
  categoryId?: string;
};

/**
 * Options for deleting a product
 */
export type DeleteProductOptions = {
  /** ID of the product to delete */
  id: string;
};

/**
 * Result from useListProducts hook
 */
export type ListProductsResult = {
  /** Array of products */
  products: Product[];
  /** Loading state */
  loading: boolean;
  /** Error message if any */
  error?: any;
  /** Function to refetch products */
  refetch: (variables?: { options: ListProductsOptions }) => Promise<any>;
  /** Function to fetch more products */
  fetchMore: (options: { variables: { options: ListProductsOptions } }) => Promise<any>;
};

/**
 * Result from useGetProduct hook
 */
export type GetProductResult = {
  /** Product data */
  product?: Product;
  /** Loading state */
  loading: boolean;
  /** Error message if any */
  error?: any;
  /** Function to refetch product */
  refetch: (variables?: { options: GetProductOptions }) => Promise<any>;
};

/**
 * Hook for fetching a list of products with pagination and filtering
 * @param options - Options for listing products including pagination, sorting, and filtering
 * @returns Object containing products array, loading state, error state, and refetch/fetchMore functions
 */
export function useListProducts(options: any = {}): any {
  const { mockData, ...queryOptions } = options;
  
  const { data, loading, error, refetch, fetchMore } = useQuery(LIST_PRODUCTS_QUERY, {
    variables: { options: queryOptions },
    skip: !!mockData,
    notifyOnNetworkStatusChange: true,
  });

  const products = mockData || (data?.listProducts?.map(productData => Product.from(productData)) || []);

  return {
    products,
    loading: mockData ? false : loading,
    error: mockData ? undefined : error,
    refetch,
    fetchMore,
  };
}

/**
 * Hook for fetching a single product by ID
 * @param options - Options containing the product ID and optional mock data
 * @returns Object containing the product, loading state, error state, and refetch function
 */
export function useGetProduct(options: GetProductOptions): GetProductResult {
  const { mockData, ...queryOptions } = options;

  const { data, loading, error, refetch } = useQuery(GET_PRODUCT_QUERY, {
    variables: { options: queryOptions },
    skip: !!mockData,
  });

  const product = mockData || (data?.getProduct ? Product.from(data.getProduct) : undefined);

  return {
    product,
    loading: mockData ? false : loading,
    error: mockData ? undefined : error,
    refetch,
  };
}

/**
 * Hook for creating a new product
 * @returns Tuple containing createProduct function and mutation state
 */
export function useCreateProduct(): [
  (product: CreateProductOptions) => Promise<Product>,
  { data?: { createProduct: Product }, loading: boolean, error?: any }
] {
  const [createProductMutation, { data, loading, error }] = useMutation(CREATE_PRODUCT_MUTATION);

  const createProduct = async (productData: CreateProductOptions): Promise<Product> => {
    const response = await createProductMutation({
      variables: { options: productData },
    });
    
    if (response.data?.createProduct) {
      return Product.from(response.data.createProduct);
    }
    
    throw new Error('Failed to create product');
  };

  return [
    createProduct, 
    { 
      data: data ? { createProduct: Product.from(data.createProduct) } : undefined, 
      loading, 
      error 
    }
  ];
}

/**
 * Hook for updating an existing product
 * @returns Tuple containing updateProduct function and mutation state
 */
export function useUpdateProduct(): [
  (product: UpdateProductOptions) => Promise<Product>,
  { data?: { updateProduct: Product }, loading: boolean, error?: any }
] {
  const [updateProductMutation, { data, loading, error }] = useMutation(UPDATE_PRODUCT_MUTATION);

  const updateProduct = async (productData: UpdateProductOptions): Promise<Product> => {
    const response = await updateProductMutation({
      variables: { options: productData },
    });
    
    if (response.data?.updateProduct) {
      return Product.from(response.data.updateProduct);
    }
    
    throw new Error('Failed to update product');
  };

  return [
    updateProduct, 
    { 
      data: data ? { updateProduct: Product.from(data.updateProduct) } : undefined, 
      loading, 
      error 
    }
  ];
}

/**
 * Hook for deleting a product
 * @returns Tuple containing deleteProduct function and mutation state
 */
export function useDeleteProduct(): [
  (options: DeleteProductOptions) => Promise<Product>,
  { data?: { deleteProduct: Product }, loading: boolean, error?: any }
] {
  const [deleteProductMutation, { data, loading, error }] = useMutation(DELETE_PRODUCT_MUTATION);

  const deleteProduct = async (options: DeleteProductOptions): Promise<Product> => {
    const response = await deleteProductMutation({
      variables: { options },
    });
    
    if (response.data?.deleteProduct) {
      return Product.from(response.data.deleteProduct);
    }
    
    throw new Error('Failed to delete product');
  };

  return [
    deleteProduct, 
    { 
      data: data ? { deleteProduct: Product.from(data.deleteProduct) } : undefined, 
      loading, 
      error 
    }
  ];
}