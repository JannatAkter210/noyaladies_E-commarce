import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api, { errorMessage } from "../../../api/axios";

const CLOUD_NAME = "ficekc05";
const UPLOAD_PRESET = "noyaladies_preset";

const AddProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [availableSizes, setAvailableSizes] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState(["S", "M", "L", "XL"]);

  const [availableColors, setAvailableColors] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    discountPrice: "",
    mainCategory: "Ladies Clothing",
    subCategory: "",
    stock: 10,
    weightOrVolume: "",
    isFeatured: false,
  });

  // ডাটাবেস থেকে Active সাইজ ও কালারগুলো লোড করা
  useEffect(() => {
    Promise.all([api.get("/sizes"), api.get("/colors")])
      .then(([sizeRes, colorRes]) => {
        setAvailableSizes((sizeRes.data.data || []).filter((s) => s.status === "Active"));
        setAvailableColors((colorRes.data.data || []).filter((c) => c.status === "Active"));
      })
      .catch((err) => console.error("Error loading sizes/colors:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const toggleSize = (sizeName) => {
    setSelectedSizes((prev) =>
      prev.includes(sizeName) ? prev.filter((s) => s !== sizeName) : [...prev, sizeName]
    );
  };

  const toggleColor = (colorName) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const uploadImageToCloudinary = async (file) => {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", UPLOAD_PRESET);

    const apiHost = ["api", "cloudinary", "com"].join(".");
    const res = await fetch(`https://${apiHost}/v1_1/${CLOUD_NAME}/image/upload`, {
      method: "POST",
      body: data,
    });

    const result = await res.json();
    if (!res.ok) {
      throw new Error(result.error?.message || "Image upload failed");
    }
    return result.secure_url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      alert("Please select a product image from your gallery!");
      return;
    }

    setLoading(true);
    try {
      const uploadedImageUrl = await uploadImageToCloudinary(imageFile);

      const payload = {
        name: formData.name,
        description: formData.description,
        price: Number(formData.price),
        discountPrice: Number(formData.discountPrice) || 0,
        mainCategory: formData.mainCategory,
        subCategory: formData.subCategory,
        images: [uploadedImageUrl],
        stock: Number(formData.stock),
        sizes: formData.mainCategory !== "Ladies Cosmetics" ? selectedSizes : [],
        colors: selectedColors,
        weightOrVolume: formData.weightOrVolume,
        isFeatured: formData.isFeatured,
      };

      await api.post("/products", payload);
      alert("🎉 Product and image uploaded successfully!");
      navigate("/dashboard/manage-products");
    } catch (err) {
      alert(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Add New Product</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Gallery Image Upload & Preview */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Image (Select from Gallery) *
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-4 border-2 border-dashed border-gray-300 rounded-xl p-4 bg-gray-50">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-28 h-32 object-cover rounded-lg shadow-sm border"
              />
            ) : (
              <div className="w-28 h-32 bg-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-500 text-center p-2">
                No Image Selected
              </div>
            )}
            <div className="flex-1 text-center sm:text-left">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-rose-900 file:text-white hover:file:bg-rose-800 cursor-pointer"
              />
              <p className="text-xs text-gray-400 mt-2">
                Supports JPG, PNG, WEBP. Select a clear photo from your device.
              </p>
            </div>
          </div>
        </div>

        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Premium Silk Kurti / Matte Velvet Lipstick"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-800 outline-none"
          />
        </div>

        {/* Main Category & Sub Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Main Category *</label>
            <select
              name="mainCategory"
              value={formData.mainCategory}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-800 outline-none"
            >
              <option value="Ladies Clothing">Ladies Clothing</option>
              <option value="Gents Clothing">Gents Clothing</option>
              <option value="Ladies Cosmetics">Ladies Cosmetics</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sub-Category *</label>
            <input
              type="text"
              name="subCategory"
              required
              value={formData.subCategory}
              onChange={handleChange}
              placeholder="e.g., Saree, Panjabi, Lipstick, Serum"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-800 outline-none"
            />
          </div>
        </div>

        {/* Price, Discount Price & Stock */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Regular Price (৳) *
            </label>
            <input
              type="number"
              name="price"
              required
              min="1"
              value={formData.price}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Discount Price (৳)
            </label>
            <input
              type="number"
              name="discountPrice"
              min="0"
              value={formData.discountPrice}
              onChange={handleChange}
              placeholder="Optional"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stock Quantity *
            </label>
            <input
              type="number"
              name="stock"
              required
              min="0"
              value={formData.stock}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
            />
          </div>
        </div>

        {/* Dynamic Clickable Sizes (For Clothing) */}
        {formData.mainCategory !== "Ladies Cosmetics" ? (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Available Sizes (Click to toggle)
            </label>
            <div className="flex flex-wrap gap-2">
              {availableSizes.map((s) => {
                const isSelected = selectedSizes.includes(s.name);
                return (
                  <button
                    key={s._id}
                    type="button"
                    onClick={() => toggleSize(s.name)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                      isSelected
                        ? "bg-rose-900 text-white border-rose-900 shadow-sm"
                        : "bg-white text-gray-700 border-gray-300 hover:border-rose-700"
                    }`}
                  >
                    {s.name}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Weight / Volume (Optional)
            </label>
            <input
              type="text"
              name="weightOrVolume"
              value={formData.weightOrVolume}
              onChange={handleChange}
              placeholder="e.g., 50ml, 100g, 3.5g"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
            />
          </div>
        )}

        {/* Dynamic Clickable Colors / Shades (For Both Clothing & Cosmetics) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {formData.mainCategory === "Ladies Cosmetics"
              ? "Select Available Shades (Optional)"
              : "Select Available Colors (Click to toggle)"}
          </label>
          <div className="flex flex-wrap gap-2">
            {availableColors.map((c) => {
              const isSelected = selectedColors.includes(c.name);
              return (
                <button
                  key={c._id}
                  type="button"
                  onClick={() => toggleColor(c.name)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                    isSelected
                      ? "bg-rose-900 text-white border-rose-900 shadow-sm"
                      : "bg-white text-gray-700 border-gray-300 hover:border-rose-700"
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-inner"
                    style={{ backgroundColor: c.hexCode }}
                  ></span>
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            name="description"
            rows="3"
            required
            value={formData.description}
            onChange={handleChange}
            placeholder="Write fabric details, skin benefits, or usage instructions..."
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-800 outline-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-rose-900 hover:bg-rose-800 text-white font-semibold py-3 rounded-lg transition"
        >
          {loading ? "Uploading Image & Publishing..." : "Publish Product"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
