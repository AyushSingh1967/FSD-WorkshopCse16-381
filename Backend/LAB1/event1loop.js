console.log("start");

process.nextTick(() => {
    console.log("nextTick");
});

setTimeout(() => {
    console.log("first setTime out");
}, 9000);
setTimeout(() => {
    console.log("second setTimeout");
}, 0);

setImmediate(() => {
    console.log("setImmediate");
});

console.log("end");