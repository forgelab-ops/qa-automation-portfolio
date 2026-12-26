const testResults = [
    { id: 1, name: "Login", status: "PASSED", duration: 1200 },
    { id: 2, name: "Create Policy", status: "FAILED", duration: 3500 },
    { id: 3, name: "Search Client", status: "PASSED", duration: 800 },
    { id: 4, name: "Update Policy", status: "FAILED", duration: 2100 },
    { id: 5, name: "Logout", status: "PASSED", duration: 500 },
    { id: 6, name: "Delete Policy", status: "SKIPPED", duration: 0 }
];

console.log("===== TEST EXECUTION REPORT =====");

function reportTestResults() {
    //Total Tests
    const totalTests = testResults.length;
    //Total PASSED tests
    const passedTests = testResults.filter(
        test => test.status === "PASSED"
    );
    //Total FAILED tests
    const failedTests = testResults.filter(
        test => test.status === "FAILED"
    );
    //Total SKIPPED tests
    const skippedTests = testResults.filter(
        test => test.status === "SKIPPED"
    );
    //Failed test names
    const failedTestsNames = testResults.filter(test => test.status === "FAILED").map(test => test.name).join(", ");
    //Total duration:
    const totalDuration = testResults.reduce(
        (total, test) => total + test.duration,
        0
    );
    //Success rate:
    const successRate = (passedTests.length/totalTests)*100;
    //Slowest test:
    const slowestTest = testResults.reduce((max, current) =>
        current.duration > max.duration ? current : max
    );
    
    

    console.log(`Total tests: ${totalTests}`);
    console.log(`Passed tests: ${passedTests.length}`);
    console.log(`Failed tests: ${failedTests.length}`);
    console.log(`Skipped tests: ${skippedTests.length}`);
    console.log();
    console.log();
    console.log(`Failed test names:\n${failedTestsNames}`);
    console.log();
    console.log();
    console.log(`Total duration: ${totalDuration} ms`);
    console.log(`Success rate: ${successRate}%`);
    console.log(`Slowest test: ${slowestTest.name} (${slowestTest.duration} ms)`);

    console.log("=================================")

}

reportTestResults();
