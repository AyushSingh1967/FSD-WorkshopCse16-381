import express from "express";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";

const app = express();

const user =[
  {id: 1, name: "Arpit", role: "Developer"},
  {id: 2, name: "Arnav", role: "Tester"},
];


const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    role: String!
  }

  type Query {
    users: [User]
    user(id: ID!): User
  }


    type Mutation {
    addUser(name: String!, role: String!): User
  }
`);


const rootValue = {
  users: () => user,
  user: ({ id }) => user.find((u) => u.id === id),
  addUser: ({ name, role }) => {
    const newUser = { id: String(user.length + 1), name, role };
    user.push(newUser);
    return newUser;
  }
};


app.all("/graphql", createHandler({ schema, rootValue }));

app.listen(8000, () => {
  console.log(`Server running on port no 8000`);
  console.log(`GraphQL endpoint: http://localhost:8000/graphql`);
});