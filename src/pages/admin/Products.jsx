import React from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "use-debounce";

// Icons
import { MdAdd, MdInventory2 } from "react-icons/md";

// Components
import Badge from "../../components/Badge";
import Button from "../../components/Button";
import EmptyState from "../../components/EmptyState";
import Image from "../../components/media/Image";
import PageHeader from "../../components/PageHeader";
import Switch from "../../components/forms/Switch";
import TableToolbar from "../../components/table/TableToolbar";
import TableActionButtons from "../../components/table/TableActionButtons";
import Table from "../../components/table/Table";

// modal screens
import ProductView from "../../modals/admin/ProductView";
import ProductForm from "../../modals/admin/ProductForm";
import Confirmation from '../../modals/Confirmation';

// Hooks
import { useAllProducts, useUpdateProduct, useDeleteProduct } from "../../hooks/admin/useProducts";
import { useAllCategories, } from "../../hooks/admin/useCategories";

// Utils
import toastify from "../../utils/toastify";
import { formatDate, formatCurrency } from "../../utils/formatters";

// Store
import useModalStore from "../../store/useModalStore";

const Products = () => {

  const { openModal, closeModal, setActionLoading } = useModalStore();

  const [searchParams, setSearchParams] = useSearchParams();

  // URL parameters
  const searchValues = {
    name: searchParams.get("search") || "",
    brand: searchParams.get("brand") || "",
  };

  const filterValues = {
    status: searchParams.get("status") || "",
    category: searchParams.get("category") || "",
  };

  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const pageSize = Math.max(1, Number(searchParams.get("limit")) || 10);

  // Debounced search
  const [debouncedSearch] = useDebounce(searchValues.name, 500);
  const [debouncedBrand] = useDebounce(searchValues.brand || "", 500);

  // API parameters
  const params = {
    ...(debouncedSearch.trim() && {
      search: debouncedSearch.trim(),
    }),
    ...(debouncedBrand.trim() && {
      brand: debouncedBrand.trim(),
    }),
    ...(filterValues.status && {
      status: filterValues.status,
    }),
    ...(filterValues.category && {
      category: filterValues.category,
    }),
    page,
    limit: pageSize,
  };

  // Fetch products
  const { data, isLoading, isError, refetch, isFetching,error } = useAllProducts(params);

  const { mutate: editProduct } = useUpdateProduct();
  const { mutate: deleteProduct } = useDeleteProduct();

  const { data: categoriesData } = useAllCategories();

  const categoriesList = categoriesData?.result?.categories || [];

  const categoryOptions = categoriesList.map((category) => ({
    label: category.name,
    value: category._id,
  }));

  const products = data?.result?.products || [];
  const total = data?.result?.total || 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  // Update URL parameters
  const updateParams = (updates) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);

      Object.entries(updates).forEach(([key, value]) => {
        if (value === "" || value === null || value === undefined) {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      });

      return next;
    });
  };

  // Search
  const handleSearchChange = (key, value) => {
    if (key === "name") {
      updateParams({ search: value, page: 1 });
    }

    if (key === "brand") {
      updateParams({ brand: value, page: 1 });
    }
  };

  // Filters
  const handleFilterChange = (key, value) => {
    updateParams({
      [key]: value,
      page: 1,
    });
  };

  // Reset
  const handleReset = () => {
    setSearchParams({});
  };

  // Pagination
  const handlePageChange = (nextPage) => {
    updateParams({ page: nextPage });
  };

  // Page size
  const handlePageSizeChange = (size) => {
    updateParams({
      limit: size,
      page: 1,
    });
  };

  // Reset button
  const isResetDisabled =
    !searchValues.name &&
    !searchValues.brand &&
    !filterValues.status &&
    !filterValues.category &&
    !searchParams.has("page") &&
    !searchParams.has("limit");

  // add products 
  const handleAdd = () => {
    openModal({
      title: "Add New Product",
      content: (
        <ProductForm
          key="add-product"
          mode="add"
          formId="product-form"
          categories={categoryOptions}
        />
      ),
      size: "xl",
      showFooter: true,
      formId: "product-form",
      action: {
        label: "Create Product",
        theme: "theme",
        loadingText: "Creating..."
      },
    });
  };

  // View product
  const handleView = (product) => {
    openModal({
      icon: MdInventory2,
      title: "Product Dtails",
      size: 'xl',
      content: (
        <ProductView
          key={product._id}
          product={product} />
      ),
    })
  };

  // edit products 
  const handleEdit = (product) => {
    openModal({
      title: "Add New Product",
      content: (
        <ProductForm
          key={product._id}
          mode="edit"
          formId="product-form"
          categories={categoryOptions}
          product={product}
        />
      ),
      size: "xl",
      showFooter: true,
      formId: "product-form",
      action: {
        label: "Update Product",
        variant: "success",
        loadingText: "Updating..."
      },
    });
  };

  // delete product
  const handleDelete = (product) => {
    openModal({
      icon: MdInventory2,
      title: "Delete Product",
      content: (
        <Confirmation
          key={product._id}
          message={`Are you sure you want to delete ${product.name}? This action cannot be undone.`}
          data={product.name}
        />
      ),
      action: {
        label: "Delete",
        variant: "danger",
        loadingText: "Deleting...",
        onClick: () => {
          setActionLoading(true)
          deleteProduct(product?._id, {
            onSuccess: () => {
              closeModal();
              toastify.success("Product deleted successfully!")
              setActionLoading(false)
            },
            onError: () => {
              toastify.error()
              setActionLoading(false)
            }
          }
          );
        },
      },
    });
  };

  // status change
  const handleStatus = (product, isActive) => {
    editProduct(
      { id: product?._id, data: { isActive } },
      {
        onSuccess: () => {
          toastify.success("Product status updated successfully");
        },
        onError: () => {
          toastify.error("Failed to update product status");
        },
      }
    );
  };

  // Table columns
  const columns = [
    {
      key: "product",
      header: "Image",
      minWidth: "80px",
      render: (row) => (
        <Image
          src={row?.images?.[0]?.url}
          alt={row?.name || "Product"}
          className="h-12 w-12 rounded-md border border-slate-200 object-cover"
        />
      ),
    },
    {
      key: "name",
      header: "Name",
      minWidth: "150px",
      render: (row) => (
        <span className="font-semibold text-slate-800">
          {row?.name || "-"}
        </span>
      ),
    },
    // {
    //   key: "description",
    //   header: "Description",
    //   minWidth: "150px",
    //   render: (row) => (
    //     <span className="block max-w-40 truncate font-semibold text-slate-800" title={row?.description}>
    //       {row?.description || "-"}
    //     </span>
    //   ),
    // },
    {
      key: "brand",
      header: "Brand",
      minWidth: "120px",
      render: (row) => (
        <span className="font-medium text-slate-700">
          {row?.brand || "-"}
        </span>
      ),
    },
    {
      key: "category",
      header: "Category",
      minWidth: "130px",
      render: (row) => (
        <span className="text-sm text-slate-600">
          {row?.category?.name || "-"}
        </span>
      ),
    },
    {
      key: "price",
      header: "Price",
      minWidth: "150px",
      render: (row) => {
        const hasDiscount =
          row?.discountPrice !== null &&
          row?.discountPrice !== undefined &&
          row.discountPrice < row.price;

        return (
          <div className="space-y-1">
            <p className="font-bold text-slate-800 text-sm">
              {formatCurrency(hasDiscount ? row.discountPrice : row.price)}
            </p>

            {hasDiscount && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 line-through">
                  {formatCurrency(row.price)}
                </span>
                <Badge variant="success" size="xs">
                  {Math.round(
                    ((row.price - row.discountPrice) / row.price) * 100
                  )}% OFF
                </Badge>
              </div>
            )}
          </div>
        );
      },
    },
    {
      key: "stock",
      header: "Stock",
      minWidth: "100px",
      render: (row) => (
        <span className={`text-sm font-semibold ${row?.stock > 0 ? "text-green-600" : "text-red-500"
          }`}>
          {row?.stock > 0 ? row.stock : "Out of Stock"}
        </span>
      ),
    },
    {
      key: "isActive",
      header: "Status",
      minWidth: "130px",
      render: (row) => (
        <Switch
          label={row?.isActive ? "Active" : "Inactive"}
          checked={row?.isActive}
          onChange={(value) => handleStatus(row, value)}
          activeColor="bg-green-600"
          size="sm"
        />
      ),
    },
    {
      key: "createdAt",
      header: "Date Created",
      minWidth: "130px",
      render: (row) => (
        <span className="text-sm text-slate-600">
          {formatDate(row?.createdAt)}
        </span>
      ),
    },
    {
      key: "action",
      header: "Actions",
      minWidth: "100px",
      render: (row) => (
        <TableActionButtons
          row={row}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ),
    },
  ];

  // Error state
  if (isError) {
    return (
      <EmptyState
        icon={MdInventory2}
        title="Failed to Load Products"
        variant="minimal"
        description={ error?.message || "Something went wrong while fetching products. Please try again."}
        size="md"
        action={
          <Button
            type="button"
            variant="themeDark"
            onClick={refetch}
            disabled={isFetching}
            text={isFetching ? "Retrying..." : "Try Again"}
          />
        }
      />
    );
  }

  return (
    <div className="space-y-5">

      <PageHeader
        titleIcon={MdInventory2}
        title="Products"
        description="Manage and organize your store products."

        actionLabel="Add Product"
        actionIcon={MdAdd}
        onClick={handleAdd}

        onRefresh={refetch}
        refreshLoading={isLoading || isFetching}
      />

      <TableToolbar
        searchFields={[
          {
            key: "name",
            type: "search",
            label: "Name",
            placeholder: "Search by product name...",
          },
          {
            key: "brand",
            type: "search",
            label: "Brand",
            placeholder: "Search by product brand...",
          },
        ]}
        searchValues={searchValues}
        onSearchChange={handleSearchChange}
        filters={[
          {
            key: "status",
            label: "Status",
            placeholder: "All Statuses",
            options: [
              { label: "Active", value: "active" },
              { label: "Inactive", value: "inactive" },
            ],
          },
          {
            key: "category",
            label: "Category",
            placeholder: "All Categories",
            options: categoryOptions,
          },
        ]}
        filterValues={filterValues}
        onFilterChange={handleFilterChange}
        onReset={handleReset}
        isResetDisabled={isResetDisabled}
      />

      <Table
        columns={columns}
        data={products}
        loading={isLoading}
        rowKey="_id"
        page={page}
        total={total}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        emptyMessage={
          <EmptyState
            icon={MdInventory2}
            iconSize={26}
            variant="minimal"
            size="sm"
            title="No Products Found"
            description="No products match your search or filter criteria."
          />
        }
      />

    </div>
  );
};

export default Products;