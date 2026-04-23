const express = require("express");
const fs =require("fs");


const app =express();
app.use(express.json());

const FILE ="book.json";
function readBook(){
    const data = fs.readFileSync(FILE);
    return JSON.parse(data);

}
function writeBooks(data){
    fs.writeFileSync(FILE,JSON.stringify(data,null,2));
}
