import React, { use } from "react";
import { RandomContext } from "./RandomContext";

export const Random = () => {
  const { rndNum, setReload, reload } = use(RandomContext);

  return (
    <div>
      <h1 className="font-bold">Random</h1>
      <p>Random Number: {rndNum}</p>
      <button
        disabled={reload}
        onClick={() => setReload(true)}
        type="button"
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Reload
      </button>
    </div>
  );
};
