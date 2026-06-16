import React from 'react';

function UserProfile({ username, followers, profilePic }) {
  return (
    <div
      style={{
        border: '1px solid gray',
        padding: '15px',
        margin: '10px',
        width: '250px',
        textAlign: 'center',
      }}
    >
      <img
        src='https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png'
        alt="Profile"
        width="120"
        height="120"
      />

      <h2>{username}</h2>

      <p>{followers} Followers</p>
    </div>
  );
}

UserProfile.defaultProps = {
  followers: 0,
  profilePic:
    'https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png',
};

export default UserProfile;