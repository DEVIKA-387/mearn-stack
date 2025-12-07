var http= require("http");
http.createServer(
    function(req, res){
        res.write('welcome to node.js programming');
        res.write('\nwelcome to node.js programming');
        res.write('\nwelcome to node.js programming');
        res.end();
        
    }


).listen(3001,console.log(".........Server ruuning on port 3001 ............"));
