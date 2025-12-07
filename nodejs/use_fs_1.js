var fs=require("fs");

fs.readFile("./sample.txt","utf-8",function(err,data)
{
if(err)
{
console.error(err);
}
console.log(data);
});