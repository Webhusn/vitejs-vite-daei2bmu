import { useState } from 'react';

function Counter({ user }) {
  return (
    <div>
      <hr />
      <h1>component</h1>
      <h2>Name:{user.name}</h2>
      <h2>Age:{user.age}</h2>
      <h2>Emai:{user.Email}</h2>
    </div>
  );
}
export default Counter;
