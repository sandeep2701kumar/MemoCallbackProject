import React, { useState } from "react";

const Child = React.memo(function Child({ handleClick, count }) {
  console.log("❌ Child Rendered");
  return (
    <>
        <h3>Child Count: {count}</h3>
        <button className="btn btn-primary" onClick={handleClick}>Increase Child Count</button>
    </>
  );
});


export default Child;