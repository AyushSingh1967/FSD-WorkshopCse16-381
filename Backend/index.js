import { EventEmitter } from 'events';
const emitter = new EventEmitter();
task.on("greet", (name) => {
    console.log(`Hello, ${name}!Welcome to the session.` );
    });

task.on("exit", (reason) => {
    console.log(` Session ending . Reason: ${reason}!`);
});
task.on("greet",(name) => {
    console.log("class joined by ayush singh");
});
task.on("exit", () => {
    console.log("class ended by ayush singh");
});
task.on("start", (course) => {
    console.log(`${course}started`);
});
task.emit("greet", "ayush");
task.emit("exit", "session ended");
task.emit("start", "JavaScript Fundamentals");