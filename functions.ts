type messagingDetails = {
    sender: string;
    receiver: string;
    message: string;
    time: number;
};


let contactus1: messagingDetails = {
    sender: "Alice",
    receiver: "Bob",
    message: "Hello Bob, how you doing now?",
    time: Date.now()
};

let contactus2: messagingDetails = {
    sender: "David",
    receiver: "Angela",
    message: "Hello Angela, how you doing now?",
    time: Date.now()
};
function updateMessage(contact:messagingDetails, newMessage:string): messagingDetails {
    try {
        if(typeof newMessage === "string" || newMessage === null || newMessage === undefined || newMessage === contact.message.charAt(0).toUpperCase() + contact.message.slice(1)   ){
            console.log("this message are verified")
            return contact
        }
    } catch (error) {
        throw new Error("Invalid message format")
    }
     contact.message = newMessage;
     contact.time = Date.now();
     return contact
}

console.log(updateMessage(contactus1, "How are you doing james?"))
console.log(contactus1);
console.log(contactus2);

function convertObjectToArray(obj: Record<string, any>): Array<{ key: string; value: any }> {
    const result: Array<{ key: string; value: any }> = [];
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            result.push({ key: key, value: obj[key] });
        }
    }
    return result;
}
console.log(convertObjectToArray({
    sender:"deo",
    reciever: "denyse",
    message: "how was it"
}))
function displayEachFruitsAtTime(myfavoritiesFruits: string[]) {
    myfavoritiesFruits.forEach((fruit, index) => {
        setTimeout(() => {
            console.log(fruit.charAt(0).toUpperCase() + fruit.slice(1));
        }, index * 2000); 
    });
}

displayEachFruitsAtTime(["oranges", "banana", "avocados", "pineapples", "sugarcane"]);
