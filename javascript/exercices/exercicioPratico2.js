const tests = [
    { id: "TC001", status: "PASSED", duration: 120 },
    { id: "TC002", status: "FAILED", duration: 450 },
    { id: "TC003", status: "PASSED", duration: 200 },
    { id: "TC004", status: "FAILED", duration: 350 },
    { id: "TC005", status: "SKIPPED", duration: 0 }
];

const passedTests = tests.filter(
    t => t.status === "PASSED"
);

const failedTestsId = tests.map(
    test => test.id

);

const failedTestSkipped = tests.find(
    t => t.status === "SKIPPED"
);

const totalDuration = tests.reduce(
    (total, test) => total + test.duration,
    0
);

const passedTestsPercentage = tests.filter (
    t => t.status === "PASSED"
);

console.log(((passedTestsPercentage.length/tests.length)*100) + "%");
