import React, { useState } from "react";

export default function Module(props) {
  const [first, setfirst] = useState(0);
  return (
    <>
      <div>{props.name}</div>
      <div>{props.count}</div>
    </>
  );
}
