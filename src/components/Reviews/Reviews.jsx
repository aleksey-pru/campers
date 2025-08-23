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
            <div className={s.nameRatingContainer}>
              <div className={s.firstLetter}>
                {r.reviewer_name[0].toUpperCase()}
              </div>
              <strong>{r.reviewer_name}</strong> ⭐{r.reviewer_rating}
            </div>
            <p>{r.comment}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Reviews;
