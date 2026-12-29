const testResults = [
    { id: 1, name: "Login", status: "PASSED", duration: 1200 },
    { id: 2, name: "Create Policy", status: "FAILED", duration: 3500 },
    { id: 3, name: "Search Client", status: "PASSED", duration: 800 },
    { id: 4, name: "Update Policy", status: "FAILED", duration: 2100 },
    { id: 5, name: "Logout", status: "PASSED", duration: 500 },
    { id: 6, name: "Delete Policy", status: "SKIPPED", duration: 0 }
];

function generateReport(results) {
    const totalTests = results.length;
    const passedTests = results.filter(test => test.status === "PASSED");
    const failedTests = results.filter(test => test.status === "FAILED");
    const skippedTests = results.filter(test => test.status === "SKIPPED");
    const failedTestNames = failedTests.map(test => test.name);
    const totalDuration = results.reduce((total, test) => total + test.duration, 0);

    // Proteção extra caso results venha vazio para evitar divisão por zero (NaN) ou erro no reduce
    const successRate = totalTests > 0 ? (passedTests.length / totalTests) * 100 : 0;
    const slowestTest = totalTests > 0 ? results.reduce((max, current) => current.duration > max.duration ? current : max)
    : null;

    return {
        totalTests,
        passedCount: passedTests.length,
        failedCount: failedTests.length,
        skippedCount: skippedTests.length,
        failedTestNames,
        totalDuration,
        successRate,
        slowestTest
    };
}

function printReport(report) {
    console.log("===== TEST EXECUTION REPORT =====");
    console.log(`Total tests: ${report.totalTests}`);
    console.log(`Passed tests: ${report.passedCount}`);
    console.log(`Failed tests: ${report.failedCount}`);
    console.log(`Skipped tests: ${report.skippedCount}\n\n`);
    console.log(`Failed test names:\n${report.failedTestNames.join(", ")}\n\n`);
    console.log(`Total duration: ${report.totalDuration} ms`);
    console.log(`Success rate: ${report.successRate}%`);
    

    if (report.slowestTest) {
        console.log(`Slowest test: ${report.slowestTest.name} (${report.slowestTest.duration} ms)`);
    } else {
        console.log("Slowest test: N/A");
    }

    console.log("=================================")
}

// Saída para CI/CD (JSON)
function exportJSON(report) {
    return JSON.stringify(report, null, 2);
}

// Execução do Fluxo
const report = generateReport(testResults);

// Terminal
printReport(report);

// CI/CD
const jsonOutput = exportJSON(report);
console.log("\n===== JSON OUTPUT =====");
console.log(jsonOutput);