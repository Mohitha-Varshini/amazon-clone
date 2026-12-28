let data="secret information";
class user{
    constructor(name,email){
        this.name=name;
        this.email=email;
    }
    viewdata(){
        console.log("website data");
    }
}
class admin extends user{
    constructor(name,email){
        super(name,email);
    }
    editdata(){
        data="some new value";
    }
}
let student1=new user("mohitha","abc");
let student2=new user("chinnu","dcf");

let adsmin1=new admin("admin","admin@gmaoil.com");