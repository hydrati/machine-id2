import typescript from "@rollup/plugin-typescript";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import terser from "@rollup/plugin-terser";
import babel from "@rollup/plugin-babel";
import { builtinModules } from "module";

export default [
  {
    input: "./src/index.ts",
    output: [
      {
        file: "./dist/index.cjs",
        format: "cjs",
        inlineDynamicImports: true
      },
      {
        file: "./dist/index.mjs",
        format: "esm",
        inlineDynamicImports: true
      }
    ],
    external: [
      "native-reg",
      ...builtinModules
    ],
    plugins: [
      typescript(),
      resolve(),
      commonjs(),
      babel({
        babelHelpers: "bundled",
        exclude: /node_modules/,
        extensions: ["ts"]
      }),
      terser()
    ]
  }
];
