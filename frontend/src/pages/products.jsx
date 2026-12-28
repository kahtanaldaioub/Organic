// src/pages/Products.jsx
import React, { useCallback, useEffect, useState } from "react";
import useProducts from "../hooks/useProducts";
import useDebouncedValue from "../hooks/useDebouncedValue";
import { deleteProduct } from "../services/productService";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { useToast } from "../hooks/useToast";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { ShoppingBag, Filter, PlusCircle } from "lucide-react";
import AdsSection from "../components/AdsSection";
import ProductGridSkeleton from "../components/ProductGridSkeleton";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";

const Products = () => {
  const {
    products,
    setProducts,
    pagination,
    setPagination,
    loading,
    error,
    loadProducts,
  } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
  });
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(search);
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const refreshProducts = useCallback(() => {
    loadProducts({
      ...appliedFilters,
      search: debouncedSearch,
      page,
      limit: pagination.limit,
    }).catch((err) => {
      console.error("Failed to load products:", err);
      showToast("Failed to load products", "error");
    });
  }, [appliedFilters, debouncedSearch, loadProducts, page, pagination.limit, showToast]);

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  const handleFilter = (e) => {
    e.preventDefault();
    setAppliedFilters({ category, minPrice, maxPrice });
    setPage(1);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setAppliedFilters({ category: "", minPrice: "", maxPrice: "" });
    setPage(1);
  };

  const handleAddToCart = (product) => {
    if (!user) {
      showToast("Please login to add items to cart", "warning");
      return;
    }
    if (user.role !== "buyer") {
      showToast("Only buyers can add to cart", "warning");
      return;
    }
    addToCart(product, 1);
    showToast(`🛒 ${product.name} added to cart!`, "success");
  };

  const getFarmer = (product) => product.farmer || product.seller || null;

  const isAdmin = user?.role === "admin";
  const isFarmer = user && (user.role === "farmer" || user.role === "seller");

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProduct(productId);
      const remainingProducts = products.filter((product) => product._id !== productId);
      setProducts(remainingProducts);
      setPagination((current) => {
        const total = Math.max(0, current.total - 1);
        return { ...current, total, totalPages: Math.ceil(total / current.limit) };
      });
      if (remainingProducts.length === 0 && page > 1) setPage(page - 1);
      showToast("✅ Product deleted successfully!", "success");
    } catch (err) {
      console.error("Failed to delete product:", err);
      showToast("Failed to delete product", "error");
    }
  };

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-green-50 via-white to-emerald-50 pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <Motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-center mb-8 flex-wrap gap-4"
          >
            <div className="flex items-center gap-3">
              <ShoppingBag className="text-green-700" size={36} />
              <h2 className="text-4xl font-extrabold text-gray-800">
                Fresh from Syrian Farms
              </h2>
            </div>
            {isFarmer && (
              <Link
                to="/add-product"
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl shadow-lg hover:bg-green-700 transition font-semibold"
              >
                <PlusCircle size={20} /> Add Product
              </Link>
            )}
          </Motion.div>

          {/* Filters */}
          <Motion.form
            onSubmit={handleFilter}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky top-20 z-10 flex flex-wrap gap-3 bg-white/80 backdrop-blur-sm border border-gray-200 p-4 rounded-2xl shadow-lg mb-10"
          >
            <input
              type="text"
              placeholder="🔎 Search products..."
              value={search}
              onChange={handleSearchChange}
              className="flex-1 min-w-45 bg-white border border-gray-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-white border border-gray-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
            >
              <option value="">All Categories</option>
              <option value="Vegetables">🥬 Vegetables</option>
              <option value="Fruits">🍎 Fruits</option>
              <option value="Dairy">🥛 Dairy</option>
              <option value="Grains">🌾 Grains & Pulses</option>
              <option value="Honey">🍯 Honey</option>
              <option value="Herbs">🌿 Herbs & Spices</option>
              <option value="Olive Oil">🍈 Olive Oil</option>
              <option value="Other">📦 Other</option>
            </select>
            <input
              type="number"
              placeholder="Min SYP"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-28 bg-white border border-gray-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
            />
            <input
              type="number"
              placeholder="Max SYP"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-28 bg-white border border-gray-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
            />
            <Motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-xl font-semibold shadow-md hover:bg-green-700 transition"
            >
              <Filter size={18} /> Filter
            </Motion.button>
          </Motion.form>

          {/* Ads Section */}
          <AdsSection />

          {/* Products Grid */}
          {loading ? (
            <ProductGridSkeleton count={pagination.limit} />
          ) : (
            <Motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {error ? (
                <div className="col-span-full">
                  <ErrorState
                    title="Products couldn't be loaded"
                    message="Check your connection, then reload the product list."
                    onRetry={refreshProducts}
                  />
                </div>
              ) : products.length > 0 ? (
                products.map((p) => {
                  const farmer = getFarmer(p);
                  const canDelete = isAdmin || (isFarmer && farmer?._id === user?._id);
                  return (
                    <Motion.div
                      key={p._id}
                      layout
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className="bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition p-4 flex flex-col"
                    >
                      <img
                        src={p.images?.[0] || "/placeholder.png"}
                        alt={p.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-48 object-cover rounded-xl shadow-sm"
                      />
                      <h3 className="font-bold mt-3 text-lg text-gray-800">{p.name}</h3>
                      <p className="text-gray-500 text-sm mb-1">{p.category}</p>
                      <p className="font-bold text-green-700 text-xl">
                        {p.price.toLocaleString()} SYP
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Farmer:{" "}
                        {farmer?.name ? (
                          <Link
                            to={`/seller/${farmer._id}`}
                            className="text-green-700 font-medium hover:underline"
                          >
                            {farmer.name}
                          </Link>
                        ) : (
                          "Unknown"
                        )}
                      </p>

                      {user && user.role === "buyer" && (
                        <div className="mt-4 flex gap-2">
                          <Motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleAddToCart(p)}
                            className="flex-1 bg-green-600 text-white py-2 rounded-xl font-medium hover:bg-green-700 shadow-md transition"
                          >
                            🛒 Add to Cart
                          </Motion.button>
                          {farmer?._id && (
                            <Link
                              to={`/chat/${farmer._id}`}
                              className="flex-1 bg-emerald-700 text-white text-center py-2 rounded-xl font-medium hover:bg-emerald-800 shadow-md transition"
                            >
                              💬 Chat
                            </Link>
                          )}
                        </div>
                      )}

                      {canDelete && (
                        <button
                          onClick={() => handleDeleteProduct(p._id)}
                          className="mt-3 w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl font-medium transition"
                        >
                          🗑️ {isAdmin ? "Delete (Admin)" : "Delete"}
                        </button>
                      )}
                    </Motion.div>
                  );
                })
              ) : (
                <div className="col-span-full">
                  <EmptyState
                    title="No products found"
                    message="Try reloading the list or clearing your search and filters."
                    onReload={refreshProducts}
                    reloadLabel="Reload products"
                    onSecondaryAction={clearFilters}
                    secondaryLabel="Clear filters"
                  />
                </div>
              )}
            </Motion.div>
          )}

          <div className="mt-8 flex items-center justify-center gap-4" aria-label="Product pagination">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={loading || page <= 1}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm text-gray-600" aria-live="polite">
              Page {page} of {Math.max(pagination.totalPages, 1)} ({pagination.total} products)
            </span>
            <button
              type="button"
              onClick={() => setPage((current) => Math.min(pagination.totalPages, current + 1))}
              disabled={loading || page >= pagination.totalPages}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;