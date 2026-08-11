Get: 

[
{
"id": 1,
"name": "John, karen, danica, joana, aaron",
"email": "johnchristian@gmail.com, joana@gmail.com, karen@gmail.com, aaron@gmail.com, danica@gmail.com"
}
]

Post: 

{
"name": "Alice",
"email": "alice@gmail.com"
}


Put: 

{
"name": "John Updated",
"email": "john.updated@gmail.com"
}


Patch:

{"email":"newemail@gmail.com"}"
Example response (user with merged changes):
{
"id": 1,
"name": "John Updated",
"email": "newemail@gmail.com"
}

Delete:

DELETE user
Method: DELETE
URL: http://localhost:3000/users/1
curl -X DELETE http://localhost:3000/users/1




Rest:

{ "name": "Phone", "price": 500 }

GraphQl:

{
"query": "{ users { id name email } }"
}