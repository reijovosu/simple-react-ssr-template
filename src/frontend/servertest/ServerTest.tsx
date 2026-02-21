import React from "react";
import { useLoaderData } from "react-router";

export const ServerTest = () => {
  const { data } = useLoaderData() as { data: { number: number } };

  return <p>Random String {data?.number}</p>;
};
