import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useInView } from "react-intersection-observer";
import { useDebouncedCallback } from "use-debounce";

// icons
import {
  MdTune, MdRefresh, MdInventory2, MdClose, MdCloudOff, MdShoppingBag,
  MdOutlineCategory, MdFilterList, MdSort,
} from "react-icons/md";

// components
import Button from "../../components/Button";
import EmptyState from "../../components/EmptyState";
import Loader from "../../components/Loader";
import Input from "../../components/forms/Input";
import Select from "../../components/forms/Select";
import ProductCard from "../../components/pages/ProductCard";

// hooks
import { useAllProducts, useCategories } from "../../hooks/user/useShop";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchParams.get("search") || "");
  const [brandInput, setBrandInput] = useState(searchParams.get("brand") || "");

  // URL Filters
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const brand = searchParams.get("brand") || "";
  const sort = searchParams.get("sort") || "newest";
  const maxPrice = searchParams.get("maxPrice") || "";

  // Update Filters
  const updateFilter = useCallback(
    (key, value) => {
      setSearchParams((prev) => {
        const params = new URLSearchParams(prev);

        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }

        params.delete("page");
        return params;
      });
    },
    [setSearchParams]
  );

  // Debounced Search
  const debouncedSearch = useDebouncedCallback((value) => {
    updateFilter("search", value.trim());
  }, 450);

  // Debounced Brand
  const debouncedBrand = useDebouncedCallback((value) => {
    updateFilter("brand", value.trim());
  }, 500);

  // Drawer Scroll Lock
  useEffect(() => {
    document.body.style.overflow = isFilterOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isFilterOpen]);

  // Clear Filters
  const clearFilters = () => {
    debouncedSearch.cancel();
    debouncedBrand.cancel();

    setSearchInput("");
    setBrandInput("");
    setSearchParams({});
  };

  // API Query Params
  const queryParams = useMemo(() => {
    const params = { sort };

    if (search) params.search = search;
    if (category) params.category = category;
    if (brand) params.brand = brand;
    if (maxPrice) params.maxPrice = maxPrice;

    return params;
  }, [search, category, brand, maxPrice, sort]);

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
  const products = productData?.pages?.flatMap(
    (page) => page?.result?.products || []
  ) || [];

  // Categories
  const categories = categoryData?.result || [];

  // Category Options
  const categoryOptions = [
    { label: "All Categories", value: "" },
    ...categories.map((item) => ({
      label: item.name,
      value: item.slug || item._id,
    })),
  ];

  // Sort Options
  const sortOptions = [
    { label: "Newest First", value: "newest" },
    { label: "Oldest First", value: "oldest" },
    { label: "Price: Low to High", value: "price-low-high" },
    { label: "Price: High to Low", value: "price-high-low" },
    { label: "Name: A to Z", value: "name-a-z" },
    { label: "Name: Z to A", value: "name-z-a" },
  ];

  // Active Filters
  const activeFilterCount = [
    search,
    category,
    brand,
    maxPrice,
    sort !== "newest" ? sort : "",
  ].filter(Boolean).length;

  const hasActiveFilters = Boolean(search || category || brand || maxPrice);

  // Infinite Scroll
  const { ref: observerRef } = useInView({
    threshold: 0,
    onChange: (inView) => {
      if (inView && hasNextPage && !isFetchingNextPage && !isLoading) {
        fetchNextPage();
      }
    },
  });

  // Search Change
  const handleSearchChange = (value) => {
    setSearchInput(value);
    debouncedSearch(value);
  };

  // Brand Change
  const handleBrandChange = (value) => {
    setBrandInput(value);
    debouncedBrand(value);
  };

  // Category Badge Click
  const handleCategoryClick = (value) => {
    updateFilter("category", value);
  };

  // Filter Content
  const renderFilters = () => (

    <div className="space-y-5">
      {/* Search */}
      <Input
        label="Search Products"
        type="search"
        value={searchInput}
        onChange={(e) => handleSearchChange(e.target.value)}
        placeholder="Search products..."
      />

      {/* Category */}
      <Select
        label="Category"
        icon={MdOutlineCategory}
        iconClassName="text-blue-600"
        name="mobileCategory"
        value={category}
        options={categoryOptions}
        onChange={(e) => updateFilter("category", e.target.value)}
        placeholder="Select Category"
      />

      {/* Brand */}
      <Input
        label="Brand"
        type="search"
        value={brandInput}
        onChange={(e) => handleBrandChange(e.target.value)}
        placeholder="Search brand..."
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

      {/* Sort */}
      <Select
        label="Sort Products"
        name="mobileSort"
        icon={MdSort}
        iconClassName="text-blue-600"
        value={sort}
        options={sortOptions}
        onChange={(e) => updateFilter("sort", e.target.value)}
      />
    </div>
  );

  return (
    <div className="space-y-3">

      {/* Shop Heading */}
      <section
        className="relative overflow-hidden rounded-md border border-blue-100 
      bg-linear-to-r from-slate-50 to-blue-50 px-5 py-3 md:px-10 md:py-5 lg:px-10"
      >

        <div className="relative z-10">
          <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#015BFA]">
            TechMarket Collection
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#061336] md:text-4xl lg:text-4xl">
            Explore the world of
            <span className="ml-2 text-[#015BFA]">technology.</span>
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Discover innovative gadgets, trusted brands and the latest
            technology — all in one place.
          </p>
        </div>

        <div className="pointer-events-none absolute -right-5 -top-10 select-none text-[150px] font-black leading-none
         text-[#015BFA]/4 sm:text-[190px]">
          TM
        </div>
      </section>

      {/* Category Badges */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#061336]">
            Browse Categories
          </h2>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => handleCategoryClick("")}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${!category
              ? "border-[#015BFA] bg-[#015BFA] text-white"
              : "border-gray-200 bg-white text-gray-600 hover:border-[#015BFA] hover:text-[#015BFA]"
              }`}
          >
            All Products
          </button>

          {categories?.slice(0, 7).map((item) => {
            const value = item.slug || item._id;
            const isActive = category === value;

            return (
              <button
                key={item._id}
                onClick={() => handleCategoryClick(value)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${isActive
                  ? "border-[#015BFA] bg-[#015BFA] text-white"
                  : "border-gray-200 bg-white text-gray-600 hover:border-[#015BFA] hover:text-[#015BFA]"
                  }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Search & Filters */}
      <section className="space-y-4">
        {/* Desktop Toolbar */}
        <div className="hidden grid-cols-1 gap-3 md:grid-cols-2 lg:grid lg:grid-cols-[minmax(200px,1fr)_190px_190px]">
          <Input
            type="search"
            value={searchInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search products..."
          />

          {/* Category */}
          <Select
            placeholder="Select Category"
            icon={MdOutlineCategory}
            iconClassName="text-blue-600"
            name="mobileCategory"
            value={category}
            options={categoryOptions}
            onChange={(e) => updateFilter("category", e.target.value)}
          />

          <Select
            name="sort"
            icon={MdSort}
            iconClassName="text-blue-600"
            value={sort}
            options={sortOptions}
            onChange={(e) => updateFilter("sort", e.target.value)}
          />
        </div>

        {/* Mobile Filter Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="relative flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-[#061336] transition hover:border-[#015BFA] hover:text-[#015BFA]"
          >
            <MdFilterList size={20} />
            Filters

            {activeFilterCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#015BFA] px-1 text-[10px] text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-gray-500">
              Applied:
            </span>

            {search && (
              <button
                onClick={() => {
                  debouncedSearch.cancel();
                  setSearchInput("");
                  updateFilter("search", "");
                }}
                className="flex cursor-pointer items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#015BFA]"
              >
                {search}
                <MdClose size={15} />
              </button>
            )}

            {category && (
              <button
                onClick={() => updateFilter("category", "")}
                className="flex cursor-pointer items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#015BFA]"
              >
                {categories.find(
                  (item) => (item.slug || item._id) === category
                )?.name || "Category"}
                <MdClose size={15} />
              </button>
            )}

            {brand && (
              <button
                onClick={() => {
                  debouncedBrand.cancel();
                  setBrandInput("");
                  updateFilter("brand", "");
                }}
                className="flex cursor-pointer items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#015BFA]"
              >
                Brand: {brand}
                <MdClose size={15} />
              </button>
            )}

            {maxPrice && (
              <button
                onClick={() => updateFilter("maxPrice", "")}
                className="flex cursor-pointer items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#015BFA]"
              >
                Under ₹{Number(maxPrice).toLocaleString("en-IN")}
                <MdClose size={15} />
              </button>
            )}

            <button
              onClick={clearFilters}
              className="cursor-pointer text-xs font-semibold text-gray-500 underline underline-offset-2 transition hover:text-red-500"
            >
              Clear all
            </button>
          </div>
        )}
      </section>

      {/* Products Section */}
      <section className="space-y-5">
        {/* Error */}
        {isError && !isLoading && (
          <EmptyState
            icon={MdCloudOff}
            variant="primary"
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
        {!isError && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {isLoading && products.length === 0
              ? Array.from({ length: 15 }).map((_, index) => (
                <ProductCard key={index} loading={true} />
              ))
              : products.map((product) => (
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
            description="Try changing your search or removing some filters to discover more products."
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

        {/* Infinite Scroll */}
        {!isLoading && !isError && hasNextPage && (
          <div
            ref={observerRef}
            className="flex min-h-20 items-center justify-center py-5"
          >
            {isFetchingNextPage && (
              <Loader text="Loading more products..." />
            )}
          </div>
        )}

        {/* End */}
        {!isLoading &&
          !isError &&
          !hasNextPage &&
          products.length > 0 && (
            <p className="py-2 lg:py-3 text-center text-xs font-medium text-gray-400">
              You've reached the end of our collection.
            </p>
          )}
      </section>

      {/* Mobile Filter Drawer */}
      <div
        className={`fixed inset-0 z-100 lg:hidden ${isFilterOpen ? "visible" : "invisible"
          }`}
      >
        {/* Overlay */}
        <div
          onClick={() => setIsFilterOpen(false)}
          className={`absolute inset-0 bg-[#061336]/50 backdrop-blur-sm transition-opacity duration-300 ${isFilterOpen ? "opacity-100" : "opacity-0"
            }`}
        />

        {/* Drawer */}
        <div
          className={`absolute bottom-0 left-0 max-h-[90vh] w-full rounded-t-2xl bg-white shadow-2xl transition-transform duration-300 ${isFilterOpen ? "translate-y-0" : "translate-y-full"
            }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-blue-50 p-2 text-[#015BFA]">
                <MdTune size={21} />
              </div>

              <div>
                <h2 className="font-bold text-[#061336]">
                  Filters
                </h2>

                <p className="text-xs text-gray-500">
                  Refine your product search
                </p>
              </div>
            </div>

            <Button
              icon={MdClose}
              iconSize={30}
              variant="transparent"
              onClick={() => setIsFilterOpen(false)}
              className="rounded-md p-2 text-gray-600 transition"
            />
          </div>

          {/* Drawer Body */}
          <div className="max-h-[60vh] overflow-y-auto px-5 py-5">
            {renderFilters()}
          </div>

          {/* Drawer Footer */}
          <div className="flex gap-3 border-t border-gray-100 p-5">
            <Button
              text="Clear All"
              variant="outline"
              onClick={clearFilters}
              className="flex-1"
            />

            <Button
              text="Show Products"
              onClick={() => setIsFilterOpen(false)}
              className="flex-1"
            />
          </div>
        </div>
      </div>

    </div>
  );
};

export default Shop;