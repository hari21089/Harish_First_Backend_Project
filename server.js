let express = require('express');
let app = express();
let fs = require('fs');
const { parse } = require('path');

app.use(express.json())

const path = "./Product.json";

// __________________Get Method__________________________________________

app.get('/getproduct', (req, res) => {

    let data = JSON.parse(fs.readFileSync(path));
    res.json(data);

})

app.post('/addproduct', (req, res) => {

    let data = JSON.parse(fs.readFileSync(path));

    let { productId, productName, description, Stock } = req.body;

    let newproduct = { productId, productName, description, Stock };

    data.push(newproduct);

    fs.writeFileSync(path, JSON.stringify(data, null, 2))

    res.json("addedSuccessfully", data)

})

app.delete('/deleteproduct/:id', (req, res) => {

    let id = parseInt(req.params.id);

    let data = JSON.parse(fs.readFileSync(path));

    data = data.filter(d => d.productId !== id)

    fs.writeFileSync(path, JSON.stringify(data, null, 2));

    res.json("DeletedSuccessfully", data)


})

app.put('/updateProduct/:id', (req, res) => {

    let id = parseInt(req.params.id);

    let data = JSON.parse(fs.readFileSync(path));

    let updateproduct = data.find(d => d.productId === id);

    updateproduct.productName = req.body.productName || updateproduct.productName;

    updateproduct.description = req.body.description || updateproduct.description;

    updateproduct.Stock = req.body.Stock || updateproduct.Stock;

    fs.writeFileSync(path, JSON.stringify(data, null, 2));

    res.json("Updated Successfully", updateproduct)



})

app.listen(9999, () => { console.log("Server is Running in Port NO.9999") })