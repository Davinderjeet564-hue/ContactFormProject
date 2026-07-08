import React from "react";

function Form() {
  return (
    <div className="border border-gray-200 dark:border-gray-800 m-10 bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl transition-all duration-500 max-w-md w-full mx-4">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col gap-4"
      >
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-semibold text-gray-500 dark:text-gray-450 mb-1 uppercase tracking-wider ml-1"
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            className="w-full h-11 border border-gray-250 dark:border-gray-700 px-4 py-2 rounded-2xl bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all duration-300"
            placeholder="Enter your name"
            required
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold text-gray-500 dark:text-gray-450 mb-1 uppercase tracking-wider ml-1"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            className="w-full h-11 border border-gray-250 dark:border-gray-700 px-4 py-2 rounded-2xl bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all duration-300"
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold text-gray-500 dark:text-gray-450 mb-1 uppercase tracking-wider ml-1"
          >
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            className="w-full h-11 border border-gray-250 dark:border-gray-700 px-4 py-2 rounded-2xl bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all duration-300"
            placeholder="Enter your phone number"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-xs font-semibold text-gray-500 dark:text-gray-450 mb-1 uppercase tracking-wider ml-1"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            className="w-full h-11 border border-gray-250 dark:border-gray-700 px-4 py-2 rounded-2xl bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all duration-300"
            placeholder="Enter your password"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full h-11 bg-indigo-600 dark:bg-indigo-500 text-white font-medium m-0 mt-2 rounded-2xl cursor-pointer hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-all duration-300 hover:shadow-lg shadow-md hover:-translate-y-0.5 active:translate-y-0"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Form;
