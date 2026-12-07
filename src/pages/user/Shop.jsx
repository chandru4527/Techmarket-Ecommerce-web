import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useInView } from "react-intersection-observer";

// icons
import { MdTune, MdRefresh, MdInventory2, MdClose, MdCloudOff, MdSearch, } from "react-icons/md";

// components
import Button from "../../components/Button";
import EmptyState from "../../components/EmptyState";
import Loader from "../../components/Loader";
import Select from "../../components/forms/Select";
import Input from "../../components/forms/Input";

import ProductCard from "../../components/pages/ProductCard";

// hooks
import { useAllProducts, useCategories } from "../../hooks/user/useShop";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [brandInput, setBrandInput] = useState("");

  // URL Filters
  const category = searchParams.get("category") || "";
  const brand = searchParams.get("brand") || "";
  const sort = searchParams.get("sort") || "newest";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";
  const inStock = searchParams.get("inStock") || "";

  // Sync Brand Input
  useEffect(() => {
    setBrandInput(brand);
  }, [brand]);

  // Update URL Filters
  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.delete("page");
    setSearchParams(params);
  };

  // Clear Filters
  const clearFilters = () => {
    setBrandInput("");
    setSearchParams({});
  };

  // Brand Search
  const handleBrandSearch = () => {
    updateFilter("brand", brandInput.trim());
  };

  // API Query Params
  const queryParams = useMemo(() => {
    const params = {};

    if (category) params.category = category;
    if (brand) params.brand = brand;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    if (inStock) params.inStock = inStock;
    if (sort) params.sort = sort;

    return params;
  }, [category, brand, minPrice, maxPrice, inStock, sort]);

  // API Hooks
  const {
    data: productData,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useAllProducts(queryParams);

  const { data: categoryData } = useCategories();

  // Products
  const products = useMemo(() => {
    return productData?.pages?.flatMap(
      (page) => page?.result?.products || []
    ) || [];
  }, [productData]);

  // Total Products
  const totalProducts = productData?.pages?.[0]?.result?.totalProducts || 0;

  // Categories
  const categories = useMemo(() => {
    return (categoryData?.result || []);
  }, [categoryData]);

  // Category Options
  const categoryOptions = useMemo(() => [
    { label: "All Categories", value: "" },
    ...categories.map((item) => ({
      label: item.name,
      value: item.slug || item._id,
    })),
  ], [categories]);

  // Sort Options
  const sortOptions = [
    { label: "Newest First", value: "newest" },
    { label: "Oldest First", value: "oldest" },
    { label: "Price: Low to High", value: "price-low-high" },
    { label: "Price: High to Low", value: "price-high-low" },
    { label: "Name: A to Z", value: "name-a-z" },
    { label: "Name: Z to A", value: "name-z-a" },
  ];

  // Top Categories
  const topCategories = useMemo(() => [
    { label: "All Products", value: "" },
    ...categories.slice(0, 7).map((item) => ({
      label: item.name,
      value: item.slug || item._id,
    })),
  ], [categories]);

  // Filter Drawer
  const openFilter = () => {
    document.body.style.overflow = "hidden";
    setIsFilterOpen(true);
  };

  const closeFilter = () => {
    document.body.style.overflow = "";
    setIsFilterOpen(false);
  };

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Infinite Scroll
  const { ref: observerRef } = useInView({
    threshold: 0,
    onChange: (inView) => {
      if (inView && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
  });

  // Reusable Filter Fields
  const renderFilters = () => (

    <div className="space-y-5">

      {/* Category */}
      <Select
        label="Category"
        name="category"
        value={category}
        options={categoryOptions}
        onChange={(e) => updateFilter("category", e.target.value)}
      />

      {/* Brand Search */}
      <div className="space-y-2">

        <Input
          label="Search Brand"
          type="search"
          value={brandInput}
          onChange={(e) => setBrandInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleBrandSearch();
          }}
          placeholder="Search brand..."
          className="w-full rounded-md border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#015BFA] focus:ring-2 focus:ring-blue-100"
        />

        <Button
          text="Search Brand"
          icon={MdSearch}
          onClick={handleBrandSearch}
          className="w-full"
        />
      </div>

      {/* Minimum Price */}
      <Select
        label="Minimum Price"
        name="minPrice"
        value={minPrice}
        options={[
          { label: "Any Price", value: "" },
          { label: "₹1,000+", value: "1000" },
          { label: "₹5,000+", value: "5000" },
          { label: "₹10,000+", value: "10000" },
          { label: "₹25,000+", value: "25000" },
          { label: "₹50,000+", value: "50000" },
        ]}
        onChange={(e) => updateFilter("minPrice", e.target.value)}
      />

      {/* Maximum Price */}
      <Select
        label="Maximum Price"
        name="maxPrice"
        value={maxPrice}
        options={[
          { label: "No Limit", value: "" },
          { label: "Under ₹5,000", value: "5000" },
          { label: "Under ₹10,000", value: "10000" },
          { label: "Under ₹25,000", value: "25000" },
          { label: "Under ₹50,000", value: "50000" },
          { label: "Under ₹1,00,000", value: "100000" },
        ]}
        onChange={(e) => updateFilter("maxPrice", e.target.value)}
      />

      {/* Availability */}
      <Select
        label="Availability"
        name="inStock"
        value={inStock}
        options={[
          { label: "All Products", value: "" },
          { label: "In Stock", value: "true" },
          { label: "Out of Stock", value: "false" },
        ]}
        onChange={(e) => updateFilter("inStock", e.target.value)}
      />
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Shop Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#061336] sm:text-3xl">
          Shop All Products
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Find your favorite gadgets and latest technology.
        </p>
      </div>

      {/* Category Badges */}
      {categories.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {topCategories.map((item) => {
            const isActive = category === item.value;

            return (
              <button
                key={item.value || "all"}
                onClick={() => updateFilter("category", item.value)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all ${isActive
                  ? "border-[#015BFA] bg-[#015BFA] text-white shadow-md shadow-blue-100"
                  : "border-gray-200 bg-white text-gray-600 hover:border-[#015BFA] hover:text-[#015BFA]"
                  }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Shop Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">

        {/* Desktop Sidebar */}
        <aside className="hidden h-fit space-y-5 rounded-md border border-gray-100 bg-white p-4 lg:block">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MdTune className="text-xl text-[#015BFA]" />
              <h2 className="font-semibold text-[#061336]">
                Filters
              </h2>
            </div>

            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-xs font-medium text-gray-500 transition hover:text-[#015BFA]"
            >
              <MdRefresh className="text-base" />
              Clear All
            </button>
          </div>

          {renderFilters()}
        </aside>

        {/* Products Section */}
        <section className="min-w-0 space-y-5">

          {/* Products Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-gray-100 bg-white p-3">
            <div>
              <h2 className="font-semibold text-[#061336]">
                All Products
              </h2>

              <p className="text-xs text-gray-500">
                {totalProducts} products available
              </p>
            </div>

            <div className="flex items-center gap-2">

              {/* Mobile Filter Button */}
              <Button
                text="Filters"
                icon={MdTune}
                variant="outline"
                onClick={openFilter}
                className="lg:hidden"
              />

              {/* Sort */}
              <div className="w-44 sm:w-48">
                <Select
                  name="sort"
                  value={sort}
                  options={sortOptions}
                  onChange={(e) => updateFilter("sort", e.target.value)}
                />
              </div>

            </div>

          </div>

          {/* Loading */}
          {isLoading && (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {[...Array(8)].map((_, index) => (
                <div
                  key={index}
                  className="h-72 animate-pulse rounded-md bg-gray-100"
                />
              ))}
            </div>
          )}

          {/* Error */}
          {isError && !isLoading && (
            <EmptyState
              icon={MdCloudOff}
              title="Something went wrong!"
              description="We couldn't load the products. Please check your connection and try again."
              action={
                <Button
                  text="Try Again"
                  onClick={() => refetch()}
                />
              }
            />
          )}

          {/* Product Grid */}
          {!isLoading && !isError && products.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !isError && products.length === 0 && (
            <EmptyState
              icon={MdInventory2}
              iconClassName="text-blue-600"
              title="No Products Found"
              description="We couldn't find products matching your selected filters. Try changing or clearing your filters."
              size="lg"
              action={
                <Button
                  text="Clear Filters"
                  icon={MdRefresh}
                  onClick={clearFilters}
                />
              }
            />
          )}

          {/* Infinite Scroll Trigger */}
          {!isLoading && !isError && hasNextPage && (
            <div
              ref={observerRef}
              className="flex min-h-16 items-center justify-center py-5"
            >
              {isFetchingNextPage && (
                <Loader text="Loading more products..." />
              )}
            </div>
          )}

          {/* End of Products */}
          {!isLoading && !isError && !hasNextPage && products.length > 0 && (
            <p className="py-6 text-center text-sm text-gray-400">
              You've reached the end of all products.
            </p>
          )}


        </section>
      </div>

      {/* Mobile & Tablet Filter Drawer */}
      <div
        className={`fixed inset-0 z-100 lg:hidden ${isFilterOpen ? "visible" : "invisible"
          }`}
      >
        {/* Overlay */}
        <div
          onClick={closeFilter}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isFilterOpen ? "opacity-100" : "opacity-0"
            }`}
        />

        {/* Drawer */}
        <div
          className={`absolute bottom-0 left-0 w-full rounded-t-2xl bg-white shadow-2xl transition-transform duration-300 ease-out ${isFilterOpen ? "translate-y-0" : "translate-y-full"
            }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div className="flex items-center gap-2">
              <MdTune className="text-xl text-[#015BFA]" />

              <h2 className="text-lg font-semibold text-[#061336]">
                Filters
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <Button
                onClick={clearFilters}
                text="Clear All"
                variant="transparent"
                className="text-sm font-medium text-[#015BFA]"
              />

              <Button
                onClick={closeFilter}
                icon={MdClose}
                iconSize={30}
                variant="transparent"
                className="h-9 w-9"
              />
            </div>
          </div>

          {/* Drawer Body */}
          <div className="max-h-[65vh] space-y-5 overflow-y-auto px-5 py-5">
            {renderFilters()}
          </div>

          {/* Drawer Footer */}
          <div className="border-t border-gray-100 p-5">
            <Button
              text="Show Products"
              onClick={closeFilter}
              className="w-full py-3.5"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;