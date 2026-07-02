import redis, { createClient } from "redis";
import fs from 'fs'
import { spawn } from "child_process";
import { file } from "bun";
const client = createClient();
client.connect()
    .then(async () => {
        while(1){
            console.log("proccessing...")
            const response = await client.rPop("problems");
            if(!response){
                await new Promise((r) => setTimeout(r, 1000));
                continue;
            }
            const jsonParse = JSON.parse(response);
            const code = jsonParse.code;
            const lang = jsonParse.lang;

            if(lang === 'cpp'){
                console.log("Running c++ code");
                // await new Promise((r) => setTimeout(r, 5000));
                const filePath = __dirname + "/code/a.cpp";
                fs.writeFileSync(filePath, code);
                spawn("g++", [filePath, "-o", "./code/out"])
                await new Promise((r) => setTimeout(r, 5000));
                const res = spawn("./code/out")
                res.stdout.on("data", (chunk) => {
                    console.log(chunk.toString())
                })
                
            } else if(lang === 'js' || lang === 'ts'){
                const filePath = __dirname + "/code/a.js"
                console.log("Running js code");
                fs.writeFileSync(filePath, code)
                const res = spawn("node", [filePath])
                res.stdout.on("data", (chunk) => {
                    console.log(chunk.toString())
                })
                await new Promise((r) => setTimeout(r, 3000))
            } else if(lang === 'py'){
                const filePath = __dirname + "./code/a.py"
                console.log("Running py code");
                fs.writeFileSync(filePath, code);
                const res = spawn("python3", [filePath])
                res.stdout.on("data",  (chunk) => {
                    console.log(chunk.toString())
                })
            }
            // update the status in DB
        }
    })