export const ModelSearch = () => {
  return (
    <form className="px-5 md:px-0 w-full md:max-w-xl">
      <input
        type="text"
        id="search"
        name="search"
        placeholder="E.g. dragon"
        autoComplete="off"
        className="bg-white py-3 pr-5 pl-5 border border-[#606060] focus:border-[#606060] rounded-full focus:outline-none focus:ring-0 w-full text-sm md:text-base placeholder-gray-500"
      />
    </form>
  );
};
