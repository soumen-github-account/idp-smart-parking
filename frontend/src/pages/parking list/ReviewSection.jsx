import React from "react";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Alenzo Endera",
    date: "24 Nov 2022",
    rating: 5,
    comment:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.",
    image: "https://i.pravatar.cc/40?img=1",
  },
  {
    id: 2,
    name: "Jhone Kenosdy",
    date: "23 Nov 2022",
    rating: 4,
    comment:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.",
    image: "https://i.pravatar.cc/40?img=2",
  },
  {
    id: 3,
    name: "Alexa Bigford",
    date: "22 Nov 2022",
    rating: 5,
    comment:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.",
    image: "https://i.pravatar.cc/40?img=3",
  },
];

const RatingBars = () => {
  const ratings = [1, 2, 3, 4, 5];
  const ratingPercentages = [10, 15, 20, 30, 25]; // Example distribution

  return (
    <div className="mt-2 space-y-1">
      {ratings.reverse().map((star, idx) => (
        <div key={star} className="flex items-center gap-2">
          <span className="text-sm text-gray-500 w-3">{star}</span>
          <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-green-500 h-2"
              style={{ width: `${ratingPercentages[idx]}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

const ReviewSection = () => {
  return (
    <div className="bg-white p-4 w-full pb-28">
      {/* Overall Rating */}
      <div className="text-center">
        <p className="text-4xl font-bold text-gray-800">4.4</p>
        <div className="flex justify-center gap-1 text-yellow-400 mt-1">
          {[...Array(4)].map((_, i) => (
            <FaStar key={i} />
          ))}
          <FaStar className="text-gray-300" />
        </div>
        <p className="text-sm text-gray-500 mt-1">Based on 323 reviews</p>
      </div>

      {/* Rating bars */}
      <div className="mt-3">
        <RatingBars />
      </div>

      {/* Reviews List */}
      <div className="mt-5 space-y-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="flex gap-3 items-start">
            <img
              src={rev.image}
              alt={rev.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h4 className="font-medium text-gray-800">{rev.name}</h4>
                <span className="text-xs text-gray-400">{rev.date}</span>
              </div>
              <div className="flex text-yellow-400 mt-1">
                {[...Array(rev.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-1">{rev.comment}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Write Review Button */}
      <div className="mt-5 flex items-center justify-center gap-2">
        <img
          src="https://i.pravatar.cc/40?img=4"
          alt="user"
          className="w-8 h-8 rounded-full object-cover"
        />
        <button className="bg-green-500 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-green-600">
          Write a review
        </button>
      </div>
    </div>
  );
};

export default ReviewSection;
