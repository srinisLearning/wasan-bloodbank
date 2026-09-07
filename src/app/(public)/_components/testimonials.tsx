import React from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "K.V.Murugan",
    role: "Regular Donor",
    content:
      "Donating blood with Wasan Blood Bank is always a seamless experience. The staff is professional, the centers are clean, and knowing I'm helping to save lives is incredibly rewarding.",
    avatar: "S",
    rating: 5,
  },
  {
    id: 2,
    name: "Vikaram Rajasekaran",
    role: "Recipient Family",
    content:
      "When my mother needed blood urgently for her surgery, Wasan Blood Bank came through immediately. I will forever be grateful to the donors who gave us more time with her.",
    avatar: "M",
    rating: 5,
  },
  {
    id: 3,
    name: "Sarah Joseph",
    role: "First-time Donor",
    content:
      "I was nervous about donating for the first time, but the intuitive app made finding a drive easy, and the on-site staff made me feel so comfortable. I'll definitely be back!",
    avatar: "E",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
      {testimonials.map((testimonial) => (
        <div
          key={testimonial.id}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col h-full"
        >
          <div className="flex items-center gap-1 mb-4 text-yellow-400">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
          </div>
          <p className="text-gray-600 text-sm italic mb-6 flex-grow">
            "{testimonial.content}"
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
              {testimonial.avatar}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900">
                {testimonial.name}
              </h4>
              <p className="text-xs text-gray-500">{testimonial.role}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
