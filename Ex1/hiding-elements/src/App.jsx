import { StarIcon } from '@heroicons/react/20/solid';

const review = {
  rating: 4,
  content:
    "I really loved this product, but then I took it out of the box and realized I didn't like it at all.",
  author: 'Emily Selman',
  avatarSrc:
    'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=256&h=256&q=80',
};

const isGoodReview = review.rating >= 4;

// Good review has rating >= 4
// If no author, hide entire Review
// If good review, show ReviewRating, otherwise hide it. In place of review content, say "No review".
export default function GoodReview() {
  if (!review.author) {
    return null;
  }
  return (
    <div className="review">
      <div className="review-wrapper">
        <img src={review.avatarSrc} className="review-avatar" />
        <div className="review-left">
          <h4 className="review-author">{review.author}</h4>
          {isGoodReview && <ReviewRating review={review} />}
        </div>
      </div>
      <div className="review-content">
        {' '}
        {isGoodReview ? review.content : 'No review'}
      </div>
    </div>
  );
}

function ReviewRating({ review }) {
  return (
    <div className="review-rating">
      {[0, 1, 2, 3, 4].map((index) => (
        <StarIcon
          key={index}
          className="review-star"
          style={{ color: index < review.rating ? 'gold' : 'lightgray' }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
