CREATE DATABASE todo_db;
use todo_db;
create table todoItems(
id int primary key auto_increment,
itemDescription varchar(100),
completed boolean default false
);
select * from todoItems;
insert into todoItems(itemDescription) values('inserted from mysql');