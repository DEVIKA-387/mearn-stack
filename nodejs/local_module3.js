let person={
    name:"sachin",
    location:"mumbai",
    greet:function(){
        console.log("I am"+this.name+" from "+this.location);
          }
};

module.exports=person;