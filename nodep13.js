function greet()
{
    console.log("Hello from abinaya");
}
const timeoutId = setTimeout(greet, 2000);
console.log("✓ Scheduled greet() in 2 seconds");

function cancelTimeout()
{
    clearTimeout(timeoutId);
    console.log("✓ Timeout cancelled before execution");
}
setTimeout(cancelTimeout, 5000);
console.log("✓ Scheduled cancelTimeout() in 5 seconds");
console.log("This message is displayed immediately");