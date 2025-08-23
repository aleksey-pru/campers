import React from 'react';
import s from '../../pages/CamperPage/CamperPage.module.css';

function Reviews({ reviews }) {
  return (
    <div className={s.reviews}>
      <h3>Reviews</h3>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((r, i) => (
          <div key={i} className={s.review}>
            <strong>{r.reviewer_name}</strong> ⭐{r.reviewer_rating}
            <p>{r.comment}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Reviews;
