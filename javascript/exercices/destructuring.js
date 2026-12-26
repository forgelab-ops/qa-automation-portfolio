const user = {
    username: "standard_user",
    password: "secret_sauce",
    role: "customer",
    active: true
};

const { username, password} = user;

console.log(username);
console.log(password);

const login = ({username, password}) => {
    console.log(`Loggin is as ${username}`); 
};

login(user);