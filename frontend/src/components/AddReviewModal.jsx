
import { useState } from "react";
import { Star } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

function AddReviewModal({ open, onClose, refreshReviews }) {
  const [guest, setGuest] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  async function handleSubmit() {
    if (!guest.trim() || !review.trim() || rating === 0) {
      alert("Please fill in all fields and select a rating.");
      return;
    }

    const token = localStorage.getItem("token");

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          guest,
          review,
          rating: Number(rating),
        }),
      });

      if (response.ok) {
        setGuest("");
        setReview("");
        setRating(0);

        await refreshReviews();
        onClose();

        alert("Review Added Successfully!");
      } else {
        const data = await response.json();
        alert(data.detail || "Unable to add review.");
      }
    } catch (err) {
      console.error(err);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 w-full max-w-[600px] shadow-2xl border border-gray-200 dark:border-slate-700 transition-colors duration-300">

        <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
          Add Review
        </h2>

        <input
          type="text"
          placeholder="Guest Name"
          value={guest}
          onChange={(e) => setGuest(e.target.value)}
          className="w-full border border-gray-300 dark:border-slate-600 rounded-xl p-3 mb-4 bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        />

        <textarea
          placeholder="Write Review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          className="w-full border border-gray-300 dark:border-slate-600 rounded-xl p-3 mb-4 bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-y"
          rows="4"
        />

        <div className="mb-6">
          <p className="font-semibold text-gray-700 dark:text-slate-200 mb-3">
            Rating
          </p>

          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={32}
                onClick={() => setRating(star)}
                className={`cursor-pointer transition duration-200 ${
                  star <= rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300 dark:text-slate-500 hover:text-yellow-400"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-4">

          <button
            onClick={onClose}
            disabled={loading}
            className="px-5 py-2 rounded-xl bg-gray-200 dark:bg-slate-600 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-slate-500 transition disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition disabled:opacity-60"
          >
            {loading ? "Adding..." : "Add Review"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default AddReviewModal;
