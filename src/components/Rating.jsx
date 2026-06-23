function Rating({ value }) {
  const stars = Math.round(value);

  return (
    <div>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star}>
          {star <= stars ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}

export default Rating;