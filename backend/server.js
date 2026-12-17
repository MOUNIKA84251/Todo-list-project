require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const mysql = require('mysql2');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: process.env.DB_PASSWORD,
    database: 'todo_db'
});
db.connect((err)=>{
    if(err){
        console.log('Error connecting to database:', err);
    }else{
        console.log('Connected to database');
    }   
});
app.use(cors());
app.use(express.json());
app.get('/',(req,res)=>{
    console.log('default route');
    db.query('select * from todoItems', (err, result) => {
        if (err) {
            console.log('Error fetching items from database:', err);
        } else {
            console.log('Items fetched from database:', result);
            res.send(result);
        }
    });
})
app.post('/add-item',(req,res)=>{
    console.log(req.body);
    
    db.query(
    'INSERT INTO todoItems(itemDescription) VALUES(?)',
    [req.body.text],
    (err, result) => {        
        if (err) {
            console.log('Error adding item to database:', err);
            return res.status(500).json({ error: 'Failed to add item' });
        } else {
            console.log('Item added to database');

            res.json({
                message: 'Item added successfully',
                id: result.insertId
            });
        }
    });
});
app.put('/update-item/:id', (req, res) => {
    const id = req.params.id;
    const text = req.body.text;

    db.query(
        'UPDATE todoItems SET itemDescription = ? WHERE id = ?',
        [text, id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: 'Item updated successfully' });
        }
    );
});
app.delete('/delete-item/:id', (req, res) => {
    const id = req.params.id;

    db.query(
        'DELETE FROM todoItems WHERE id = ?',
        [id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: 'Item deleted successfully' });
        }
    );
});
// Complete or uncomplete a todo
app.patch('/complete-item/:id', (req, res) => {

    const id = req.params.id;
    const completed = req.body.completed;

    db.query(
        'UPDATE todoItems SET completed = ? WHERE id = ?',
        [completed, id],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({ error: err.message });
            }

            res.json({
                message: 'Task status updated successfully'
            });
        }
    );

});
app.listen(3000,()=>{
    console.log('server started running on port 3000')
})