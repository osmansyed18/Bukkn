const express = require("express");
const app = express();
const mongoose= require("mongoose");
const Listing = require("./models/listing")
const path= require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust"

main().then(()=>{
    console.log("DB connected succesfully")
}).catch(err=>{
    console.log(err)
})

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

app.get("/",(req,res)=>{
    res.send("hi my name is osman");
})

app.get("/listings", async (req,res)=>{
    const allListings= await Listing.find({})
    res.render("listings/index.ejs",{allListings});
});

app.post("/listings",async (req,res)=>{
    const newListing=new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
})

app.get("/listings/new",(req,res) => {
    res.render("listings/new.ejs");
})

app.get("/listings/:id", async(req,res)=>{
    let {id} =req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs",{listing});
});


app.get("/listings/:id/edit",async(req,res)=>{
    let {id} =req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs",{listing})
})

//UPDATE LISTING

app.put("/listings/:id", async(req,res)=>{
    let {id} =req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listings/${id}`);
})

//DELETE

app.delete("/listings/:id", async(req,res)=>{
    let {id} =req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
})

// app.get("/testlisting", async (req,res)=>{
//     let sampleListing= new Listing({
//         title: "My New Villa",
//         description:"By the Beach",
//         price: 1200,
//         location: "Calangute,Goa",
//         country: "India",
//     });
    
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("succeful");
// });

app.listen(5000,()=>{
    console.log("server is listening to port 5000");
});