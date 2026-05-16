import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';
import Counter from './Counter';

function App() {
  let Userob = {
    name: 'hus',
    age: '29',
    Email: 'husnnnn',
  };
  let Userob1 = {
    name: 'hus',
    age: '29',
    Email: 'husnnnn',
  };
  let Userob2 = {
    name: 'hus',
    age: '29',
    Email: 'husnnnn',
  };
  let userArray = ['nit', 'hit', 'rd'];
  return (
    <>
      <div>
        <h1>Here is Props</h1>
        <Counter user={Userob} />
        <Counter user={Userob1} />
        <Counter user={Userob2} />
        <User names={userArray} />
      </div>
    </>
  );
}

export default App;
