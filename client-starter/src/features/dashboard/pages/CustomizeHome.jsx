import { useEffect, useState } from "react";
import api, { errorMessage } from "../../../api/axios";
import Loader from "../../../components/ui/Loader";

const CLOUD_NAME = "ficekc05";
const UPLOAD_PRESET = "noyaladies_preset";

const CustomizeHome = () => {
  const [form, setForm] = useState({
    offerActive: true,
    offerText: "CLOCK'S TICKING... THE OFFER ENDS IN !",
    offerEndDate: "",
    heroTitle: "",
    heroSubtitle: "",
    heroBannerImg: "",
    promoTopTitle: "",
    promoTopImg: "",
    promoBottomTitle: "",
    promoBottomImg: "",
    catSistersImg: "",
    catBrothersImg: "",
    catMakeupImg: "",
    catNewImg: "",
  });
  const [loading, setLoading] = useState(true);
  const [uploadingField, setUploadingField] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/settings").then((res) => {
      if (res.data.data) setForm((prev) => ({ ...prev, ...res.data.data }));
      setLoading(false);
    });
  }, []);

  const uploadToCloudinary = async (file) => {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", UPLOAD_PRESET);

    const apiHost = ["api", "cloudinary", "com"].join(".");
    const res = await fetch(`https://${apiHost}/v1_1/${CLOUD_NAME}/image/upload`, {
      method: "POST",
      body: data,
    });

    const result = await res.json();
    if (!res.ok) throw new Error(result.error?.message || "Upload failed");
    return result.secure_url;
  };

  const handleImageUpload = async (e, fieldName) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingField(fieldName);
    try {
      const url = await uploadToCloudinary(file);
      setForm((prev) => ({ ...prev, [fieldName]: url }));
    } catch (err) {
      alert(err.message);
    } finally {
      setUploadingField("");
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put("/settings", form);
      alert("🎉 Home Page banners, offer timer & photos updated!");
    } catch (err) {
      alert(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  const categoryFields = [
    { label: "For Ladies", field: "catSistersImg" },
    { label: "For Gents", field: "catBrothersImg" },
    { label: "Cosmetics", field: "catMakeupImg" },
    { label: "New Arrivals", field: "catNewImg" },
  ];

  // লোকাল টাইমজোনের সাথে মিলিয়ে datetime-local ফরম্যাট করার হেল্পার
  const getLocalDateTime = (dateVal) => {
    if (!dateVal) return "";
    const d = new Date(dateVal);
    if (isNaN(d.getTime())) return "";
    const offset = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - offset).toISOString().slice(0, 16);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">
        Customize Home Page & Offer Timer
      </h2>
      <p className="text-xs text-gray-500 mb-6">
        Control the top countdown offer bar, hero banners, promo cards, and category photos.
      </p>

      <form onSubmit={handleSave} className="space-y-6">
        {/* 0. Top Countdown Offer Bar Settings */}
        <div className="p-5 border rounded-2xl bg-pink-50/70 border-pink-200 space-y-3">
          <div className="flex flex-wrap justify-between items-center gap-2">
            <h3 className="font-bold text-sm text-rose-900">0. Top Countdown Offer Bar</h3>
            <label className="flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(form.offerActive)}
                onChange={(e) => setForm({ ...form, offerActive: e.target.checked })}
                className="w-4 h-4 accent-rose-900"
              />
              Show Offer Bar on Website
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Offer Headline</label>
              <input
                type="text"
                value={form.offerText || ""}
                onChange={(e) => setForm({ ...form, offerText: e.target.value })}
                placeholder="CLOCK'S TICKING... THE OFFER ENDS IN !"
                className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Offer End Date & Time
              </label>
              <input
                type="datetime-local"
                value={getLocalDateTime(form.offerEndDate)}
                onChange={(e) => setForm({ ...form, offerEndDate: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
              />
            </div>
          </div>
        </div>

        {/* 1. Main Hero Banner */}
        <div className="p-5 border rounded-2xl bg-gray-50 space-y-3">
          <h3 className="font-bold text-sm text-rose-900">1. Main Left Hero Banner</h3>
          <input
            type="text"
            value={form.heroTitle}
            onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
            placeholder="Main Headline"
            className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
          />
          <textarea
            rows="2"
            value={form.heroSubtitle}
            onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
            placeholder="Subtitle text"
            className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
          />
          <div className="flex items-center gap-4">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "heroBannerImg")}
              className="text-xs"
            />
            {uploadingField === "heroBannerImg" && (
              <span className="text-xs text-amber-600 font-semibold">Uploading...</span>
            )}
            {form.heroBannerImg && (
              <img
                src={form.heroBannerImg}
                alt="Hero"
                className="h-20 w-32 rounded-lg object-cover border"
              />
            )}
          </div>
        </div>

        {/* 2. Right Top & Bottom Promo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 border rounded-2xl bg-gray-50 space-y-3">
            <h3 className="font-bold text-sm text-rose-900">2. Right Top Card</h3>
            <input
              type="text"
              value={form.promoTopTitle}
              onChange={(e) => setForm({ ...form, promoTopTitle: e.target.value })}
              placeholder="Title (e.g. Luxury Cosmetics)"
              className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "promoTopImg")}
              className="text-xs"
            />
            {uploadingField === "promoTopImg" && (
              <p className="text-xs text-amber-600 font-semibold">Uploading...</p>
            )}
            {form.promoTopImg && (
              <img
                src={form.promoTopImg}
                alt="Top Promo"
                className="h-20 w-full rounded-lg object-cover border"
              />
            )}
          </div>

          <div className="p-5 border rounded-2xl bg-gray-50 space-y-3">
            <h3 className="font-bold text-sm text-rose-900">3. Right Bottom Card</h3>
            <input
              type="text"
              value={form.promoBottomTitle}
              onChange={(e) => setForm({ ...form, promoBottomTitle: e.target.value })}
              placeholder="Title (e.g. Ladies & Gents Wear)"
              className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "promoBottomImg")}
              className="text-xs"
            />
            {uploadingField === "promoBottomImg" && (
              <p className="text-xs text-amber-600 font-semibold">Uploading...</p>
            )}
            {form.promoBottomImg && (
              <img
                src={form.promoBottomImg}
                alt="Bottom Promo"
                className="h-20 w-full rounded-lg object-cover border"
              />
            )}
          </div>
        </div>

        {/* 3. Shop by Category 4 Circle Photos */}
        <div className="p-5 border rounded-2xl bg-gray-50 space-y-4">
          <h3 className="font-bold text-sm text-rose-900">
            4. Shop by Category (4 Circle Photos)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {categoryFields.map((item) => (
              <div key={item.field} className="bg-white p-3 rounded-xl border space-y-2">
                <p className="text-xs font-bold text-gray-800">{item.label}</p>
                {form[item.field] && (
                  <img
                    src={form[item.field]}
                    alt={item.label}
                    className="w-16 h-16 rounded-full object-cover border mx-auto"
                  />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, item.field)}
                  className="text-[11px] w-full"
                />
                {uploadingField === item.field && (
                  <p className="text-[11px] text-amber-600 font-semibold">Uploading...</p>
                )}
              </div>
            ))}
          </div>
                  {/* 5. Floating WhatsApp Button Number */}
        <div className="p-5 border rounded-2xl bg-emerald-50/60 border-emerald-200 space-y-2">
          <h3 className="font-bold text-sm text-emerald-900">
            5. WhatsApp Floating Button (Optional)
          </h3>
          <p className="text-xs text-gray-600">
            Enter your WhatsApp number (e.g. 017XXXXXXXX). Leave empty to hide the button.
          </p>
          <input
            type="text"
            value={form.whatsappNumber || ""}
            onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
            placeholder="017XXXXXXXX"
            className="w-full md:w-1/2 border rounded-lg px-3 py-2 text-sm bg-white"
          />
        </div>

        </div>

        <button
          type="submit"
          disabled={saving || Boolean(uploadingField)}
          className="w-full bg-rose-900 hover:bg-rose-800 disabled:bg-gray-400 text-white font-semibold py-3.5 rounded-xl text-sm transition"
        >
          {saving ? "Saving All Changes..." : "Save Home Page Design"}
        </button>
      </form>
    </div>
  );
};

export default CustomizeHome;
