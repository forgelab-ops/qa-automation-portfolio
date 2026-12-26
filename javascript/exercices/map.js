const tests = [
    { id: "TC001", status: "PASSED", duration: 120 },
    { id: "TC002", status: "FAILED", duration: 450 },
    { id: "TC003", status: "PASSED", duration: 200 },
    { id: "TC004", status: "FAILED", duration: 350 },
    { id: "TC005", status: "SKIPPED", duration: 0 }
];

const testIds = tests.map(test => test.id);

console.log(testIds);