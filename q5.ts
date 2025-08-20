// // ques 5
// type EmailTask = {
//   type: "email";
//   address: string;
// };

// type LogTask = {
//   type: "log";
//   message: string;
// };

// //using or operator 
// type Task = EmailTask | LogTask;

// const tasks: Task[] = [
//   { type: "email", address: "test@test.com" },
//   { type: "log", message: "User logged in" },
// ];

// function processTask(task: Task): string {
//   // using here discriminated union 
//   if (task.type === "email") {
//     return `Sent email to ${task.address}`;
//   } else if (task.type === "log") {
//     return `Log: ${task.message}`;
//   }
//   return "Unknown task is given";
// }

// for (const task of tasks) {
//   console.log(processTask(task));
// }

// using function overloading 

type EmailTask = {
  type: "email";
  address: string;
};

type LogTask = {
  type: "log";
  message: string;
};

type Task = EmailTask | LogTask;

const tasks: Task[] = [
  { type: "email", address: "test@test.com" },
  { type: "log", message: "User logged in" },
];

function processTask(task: EmailTask): string;
function processTask(task: LogTask): string;
function processTask(task: Task): string;  // adding union part as well here 

function processTask(task: Task): string {
  switch (task.type) {
    case "email":
      return `Sent email to ${task.address}`;
    case "log":
      return `Log: ${task.message}`;
  }
}

for (const task of tasks) {
  console.log(processTask(task));
}


