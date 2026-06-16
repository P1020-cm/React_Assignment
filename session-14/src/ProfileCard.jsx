function ProfileCard({
  name,
  profilePic,
  bio,
}) {
  return (
    <div className="profile-card">
      <img
        src={profilePic}
        alt={name}
        className="profile-img"
      />

      <h2>{name}</h2>

      <p>{bio}</p>
    </div>
  );
}

export default ProfileCard;