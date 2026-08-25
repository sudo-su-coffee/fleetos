import { createTRPCReact } from "@trpc/react-query";
// import { inferRouterInputs, inferRouterOutputs } from "@trpc/server";
// import type { AppRouter } from "backend-alt-mobility/local";

export const trpc = createTRPCReact<any>();
export type RouterInput = any;
export type RouterOutput = any;
