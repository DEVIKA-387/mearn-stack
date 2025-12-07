var si=setInterval(function () {
    console.log("Nodejs programming");
  }, 1000);
  
   setTimeout(() => {
    clearInterval(si);
  }, 4000);