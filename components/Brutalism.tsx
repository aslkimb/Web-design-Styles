import React from 'react';

const Brutalism: React.FC = () => {
  return (
    <div className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gray-200 font-['Times_New_Roman',_serif]">
      <div className="max-w-4xl mx-auto bg-white border-2 border-black p-4 sm:p-6">
        <h1>Brutalism</h1>
        <p>
          Inspired by Brutalist architecture, this design style is raw, functional, and honest about its medium. It uses unstyled or minimally styled HTML elements, prioritizing content structure above all else.
        </p>
        <hr className="my-4" />
        <h2>Core Principles</h2>
        <ul>
          <li>Content is readable on all devices.</li>
          <li>Only the most robust and well-supported HTML/CSS features are used.</li>
          <li>The page is lightweight and performs quickly.</li>
          <li>It is honest and transparent about its digital nature.</li>
        </ul>
        <hr className="my-4" />
        <h3>Example Form</h3>
        <form>
          <label htmlFor="name">Name:</label><br />
          <input type="text" id="name" name="name" className="border" /><br />
          <label htmlFor="email">Email:</label><br />
          <input type="email" id="email" name="email" className="border" /><br /><br />
          <input type="submit" value="Submit" className="bg-gray-300 border p-1" />
          <button type="reset" className="bg-gray-300 border p-1 ml-2">Reset</button>
        </form>
        <hr className="my-4" />
        <p>
          This is a <a href="#">hyperlink</a>. It looks like a hyperlink. There are no fancy hover effects. What you see is what you get. The focus is on function, not form.
        </p>
      </div>
    </div>
  );
};

export default Brutalism;