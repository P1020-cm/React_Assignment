import React from 'react';

function UserGreeting(props) {
  return (
    <h2>Hello, {props.username}!</h2>
  );
}

export default UserGreeting;